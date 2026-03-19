const connection = require("../connection");
const { getIP } = require("./clientIP");


// ===================================================================
// GET ALL PRODUCT
// ===================================================================
const getallbrand = async (req, res) => {
  try {
    const data = await connection.query(
      "select * from brand where status >= 0"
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

const getbyidbrand = async (req, res) => {
  try {
    const { brand_id } = req.params;
    if (!brand_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from brand where brand_id = ?",
      [brand_id]
    );
    if (data[0][0]?.brand_id) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
        status: false,
        message: "failed to update",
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
const createbrand = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      brand_name,
      short_des,
      description,
      brand_image,
      banner_image,
      icon,
      slug,
      status,
      meta_title, 
      meta_des,
      category_id 
    } = req.body;

    const [data] = await connection.query(
      `INSERT INTO brand 
       (brand_name, short_des, description, brand_image, banner_image, icon, slug, meta_title, meta_des, status, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        brand_name,
        short_des,
        description,
        JSON.stringify(Array.isArray(brand_image) ? brand_image : [brand_image]),
        JSON.stringify(Array.isArray(banner_image) ? banner_image : [banner_image]),
        JSON.stringify(Array.isArray(icon) ? icon : [icon]),
        slug,
        meta_title,
        meta_des,
        status,
        clientIP
      ]
    );

    const brand_id = data.insertId;

    // CATEGORY MAPPING
    if (category_id) {
      const categoryIdsArray = category_id.split(",");
      for (let catId of categoryIdsArray) {
        await connection.query(
          `INSERT INTO brand_category_map (brand_id, category_id, status, created_at, updated_at)
           VALUES (?, ?, ?, NOW(), NOW())`,
          [brand_id, catId, 1]
        );
      }
    }

    res.status(200).json({
      status: true,
      message: "Brand added successfully",
      brand_id,
      ip: clientIP,
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// ===================================================================
// UPDATE PRODUCT
// ===================================================================
const updatebyidbrand = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { brand_id } = req.params;

    if (!brand_id) {
      return res.status(400).json({
        status: false,
        message: "Brand ID not provided",
      });
    }

    const {
      brand_name,
      short_des,
      description,
      brand_image,
      banner_image,
      icon,
      slug,
      status,
      meta_title,
      meta_des,
      category_id,
    } = req.body;

    await connection.query(
      `UPDATE brand SET 
        brand_name=?, 
        short_des=?, 
        description=?,
        brand_image=?, 
        icon=?, 
        slug=?, 
        banner_image=?, 
        meta_title=?, 
        meta_des=?, 
        status=?, 
        ip=?, 
        updated_at=NOW()
      WHERE brand_id=?`,
      [
        brand_name,
        short_des,
        description,
        JSON.stringify(brand_image),
        JSON.stringify(icon),
        slug,
        JSON.stringify(banner_image),
        meta_title,
        meta_des,
        status,
        clientIP,
        brand_id
      ]
    );

    // UPDATE CATEGORY IF PROVIDED
    if (category_id) {
      const categoryIds = category_id.split(",").map(id => id.trim());

      for (let catId of categoryIds) {
        const [existing] = await connection.query(
          `SELECT * FROM brand_category_map WHERE brand_id=? AND category_id=?`,
          [brand_id, catId]
        );

        if (existing.length > 0) {
          await connection.query(
            `UPDATE brand_category_map 
             SET status=1, updated_at=NOW()
             WHERE brand_id=? AND category_id=?`,
            [brand_id, catId]
          );
        } else {
          await connection.query(
            `INSERT INTO brand_category_map (brand_id, category_id, status, created_at, updated_at)
             VALUES (?, ?, 1, NOW(), NOW())`,
            [brand_id, catId]
          );
        }
      }
    }

    res.status(200).json({
      status: true,
      message: "Brand updated successfully",
      ip: clientIP,
    });

  } catch (error) {
    console.error("Error updating brand:", error);
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};


// ===================================================================
// DELETE PRODUCT
// ===================================================================
const deletebyidbrand = async (req, res) => {
  try {
    const { brand_id } = req.params;
    if (!brand_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE brand SET status=-1 WHERE brand_id=?",
      [brand_id]
    );

    if (data[0].affectedRows) {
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
const updatebyidbrandstatus = async (req, res) => {
  try {
    const { brand_id } = req.params;

    if (!brand_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const data = await connection.query(
      "UPDATE brand SET status=? WHERE brand_id=?",
      [status, brand_id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "Status updated successfully",
      });
    } else if (data[0].affectedRows === 0) {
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
// SPECIFICATION CREATE
// ===================================================================
const createSpecification = async (req, res) => {
  try {
    const { brand_id, specificationData } = req.body;

    if (!brand_id) {
      return res.status(400).json({ 
        status: false, 
        message: "Brand ID required" 
      });
    }

    const formattedSpec = specificationData.map((item) => ({
      img: item.img[0],
      title: item.title,
      content: item.content,
    }));

    await connection.query(
      `UPDATE brand SET specification_data=? WHERE brand_id=?`,
      [JSON.stringify(formattedSpec), brand_id]
    );

    res.status(200).json({
      status: true,
      message: "Specification added successfully",
    });
  } catch (error) {
    res.status(500).json({ 
      status: false, 
      message: error.message 
    });
  }
};


// ===================================================================
// SPECIFICATION UPDATE
// ===================================================================
const updateSpecification = async (req, res) => {
  try {
    const { brand_id } = req.params;
    const specificationData = req.body;

    const data = await connection.query(
      `UPDATE brand SET specification_data=? WHERE brand_id=?`,
      [JSON.stringify(specificationData), brand_id]
    );

    res.status(200).json({
      status: true,
      message: "Specification updated successfully",
      data: data[0],
    });
  } catch (error) {
    res.status(500).json({ 
      status: false, 
      message: error.message 
    });
  }
};


// ===================================================================
module.exports = {
  getallbrand,
  getbyidbrand,
  createbrand,
  updatebyidbrand,
  deletebyidbrand,
  updatebyidbrandstatus,
  createSpecification,
  updateSpecification,
};
