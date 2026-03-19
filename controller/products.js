const connection = require("../connection");
const { getIP } = require("./clientIP");

// ===================================================================
// GET ALL PRODUCT
// ===================================================================
const getallproduct = async (req, res) => {
  try {
    const data = await connection.query(
      "SELECT * FROM product WHERE status >= 0"
    );

    if (data && data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Record not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const getbyidproduct = async (req, res) => {
  try {
    const { product_id } = req.params;
    if (!product_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "SELECT * FROM product WHERE product_id = ?",
      [product_id]
    );
    if (data[0][0]?.product_id) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
        status: false,
        message: "Record not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// ===================================================================
// CREATE PRODUCT
// ===================================================================
const createproduct = async (req, res) => {
  const conn = await connection.getConnection();
  try {
    await conn.beginTransaction();

    const clientIP = getIP(req);

    const {
      product_name,
      product_image,
      sort_order,
      short_des,
      slug,
      status,
      category_id 
    } = req.body;

    // ✅ INSERT INTO product (NO category_id)
    const [data] = await conn.query(
      `INSERT INTO product
       (product_name, product_image, sort_order, short_des, slug, status, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        product_name,
        product_image,
        sort_order,
        short_des,
        slug,
        status,
        clientIP
      ]
    );

    const product_id = data.insertId;

    // ✅ INSERT INTO product_category_map
    if (category_id) {
      const categoryIds = category_id
        .split(",")
        .map(id => id.trim())
        .filter(Boolean);

      for (const catId of categoryIds) {
        await conn.query(
          `INSERT INTO product_category_map
           (product_id, category_id, status, ip)
           VALUES (?, ?, 1, ?)`,
          [product_id, catId, clientIP]
        );
      }
    }

    await conn.commit();

    res.status(200).json({
      status: true,
      message: "Product created successfully",
      product_id
    });

  } catch (error) {
    await conn.rollback();
    res.status(500).json({
      status: false,
      message: error.message
    });
  } finally {
    conn.release();
  }
};


// =====================================================
// =====================================================
// =====================================================
// UPDATE PRODUCT BY ID (CATEGORY AS ARRAY / JSON)
// =====================================================
const updatebyidproduct = async (req, res) => {
  const conn = await connection.getConnection();

  try {
    await conn.beginTransaction();

    const clientIP = getIP(req);
    const { product_id } = req.params;

    const {
      product_name,
      product_image,
      sort_order,
      short_des,
      slug,
      status,
      category_id 
    } = req.body;

    /* ---------------------------------------
       NORMALIZE CATEGORY IDS (ARRAY SAFE)
    --------------------------------------- */
    let categoryIds = [];

    if (Array.isArray(category_id)) {
      categoryIds = category_id.map(id => Number(id)).filter(Boolean);
    } else if (typeof category_id === "string") {
      categoryIds = category_id
        .split(",")
        .map(id => Number(id.trim()))
        .filter(Boolean);
    }

    // CONVERT TO JSON FOR PRODUCT TABLE
    const categoryJson = categoryIds.length ? JSON.stringify(categoryIds) : null;

    /* ---------------------------------------
       UPDATE PRODUCT TABLE
    --------------------------------------- */
    const [result] = await conn.query(
      `UPDATE product SET
        product_name  = ?,
        category_id   = ?,
        product_image = ?,
        sort_order    = ?,
        short_des     = ?,
        slug          = ?,
        status        = ?,
        ip            = ?
       WHERE product_id = ?`,
      [
        product_name,
        categoryJson,        // 👈 ARRAY STORED HERE
        product_image,
        sort_order,
        short_des,
        slug,
        status,
        clientIP,
        product_id
      ]
    );

    if (!result.affectedRows) {
      await conn.rollback();
      return res.status(404).json({
        status: false,
        message: "Product not found"
      });
    }

    /* ---------------------------------------
       SYNC PRODUCT CATEGORY MAP
    --------------------------------------- */
    if (categoryIds.length > 0) {

      // DELETE REMOVED CATEGORIES
      await conn.query(
        `DELETE FROM product_category_map
         WHERE product_id = ?
         AND category_id NOT IN (${categoryIds.map(() => "?").join(",")})`,
        [product_id, ...categoryIds]
      );

      // INSERT / UPDATE CURRENT CATEGORIES
      for (const catId of categoryIds) {
        const [exists] = await conn.query(
          `SELECT id FROM product_category_map
           WHERE product_id = ? AND category_id = ?`,
          [product_id, catId]
        );

        if (exists.length > 0) {
          await conn.query(
            `UPDATE product_category_map
             SET status = 1, ip = ?
             WHERE product_id = ? AND category_id = ?`,
            [clientIP, product_id, catId]
          );
        } else {
          await conn.query(
            `INSERT INTO product_category_map
             (product_id, category_id, status, ip)
             VALUES (?, ?, 1, ?)`,
            [product_id, catId, clientIP]
          );
        }
      }

    } else {
      // NO CATEGORY → CLEAR ALL
      await conn.query(
        `DELETE FROM product_category_map WHERE product_id = ?`,
        [product_id]
      );

      await conn.query(
        `UPDATE product SET category_id = NULL WHERE product_id = ?`,
        [product_id]
      );
    }

    await conn.commit();

    res.status(200).json({
      status: true,
      message: "Product updated successfully"
    });

  } catch (error) {
    await conn.rollback();
    res.status(500).json({
      status: false,
      message: error.message
    });
  } finally {
    conn.release();
  }
};// DELETE PRODUCT
// ===================================================================
const deletebyidproduct = async (req, res) => {
  try {
    const { product_id } = req.params;
    if (!product_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [data] = await connection.query(
      "UPDATE product SET status=-1 WHERE product_id=?",
      [product_id]
    );

    if (data.affectedRows) {
      res.status(200).json({
        status: true,
        message: "Deleted successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// ===================================================================
// UPDATE PRODUCT STATUS
// ===================================================================
const updatebyidproductstatus = async (req, res) => {
  try {
    const { product_id } = req.params;

    if (!product_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const [data] = await connection.query(
      "UPDATE product SET status=? WHERE product_id=?",
      [status, product_id]
    );

    if (data.changedRows) {
      return res.json({
        status: true,
        message: "Status updated successfully",
      });
    } else if (data.affectedRows === 0) {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.json({
      error: error.message,
    });
  }
};

// ===================================================================
module.exports = {
  getallproduct,
  getbyidproduct,
  createproduct,
  updatebyidproduct,
  deletebyidproduct,
  updatebyidproductstatus,
};