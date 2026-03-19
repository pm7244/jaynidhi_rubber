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
/* =========================
   CREATE PRODUCT
========================= */
const createProduct = async (req, res) => {
  const conn = await connection.getConnection();
  try {
    await conn.beginTransaction();

    const clientIP = getIP(req);

    const {
      category_id,
      product_name,
      product_image,
      sort_order,
      short_des,
      slug,
      status
    } = req.body;

    // 1️⃣ Insert product
    const [productResult] = await conn.query(
      `INSERT INTO product (
        product_name,
        product_image,
        sort_order,
        short_des,
        slug,
        status,
        ip
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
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

    const product_id = productResult.insertId;

    // 2️⃣ Insert product-category mapping
    await conn.query(
      `INSERT INTO product_category_map (
        category_id,
        product_id,
        status
      ) VALUES (?, ?, ?)`,
      [category_id, product_id, status]
    );

    await conn.commit();

    res.status(200).json({
      status: true,
      message: "Product created successfully",
      product_id,
      ip: clientIP
    });

  } catch (error) {
    await conn.rollback();
    res.status(500).json({
      status: false,
      error: error.message
    });
  } finally {
    conn.release();
  }
};

// ===================================================================
// UPDATE PRODUCT
// ===================================================================
const updatebyidproduct = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { product_id } = req.params;

    if (!product_id) {
      return res.status(400).json({
        status: false,
        message: "Product ID not provided"
      });
    }

    const {
      product_name,
      sort_order,
      
      short_des,
      slug,
      status,
      product_image
    } = req.body;

    const [result] = await connection.query(
      `UPDATE product SET 
        product_name=?, 
        sort_order=?, 

        short_des=?, 
        slug=?, 
        status=?, 
        product_image=?,
        ip=?
      WHERE product_id=?`,
      [
        product_name,
        sort_order,

        short_des,
        slug,
        status,
        product_image,
        clientIP,
        product_id
      ]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Product updated successfully",
        ip: clientIP
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Product not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message
    });
  }
};


// ===================================================================
// DELETE PRODUCT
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