const connection = require("../connection");
const { getIP } = require("../controller/clientIP");



// =========================
const getallsubproduct = async (req, res) => {
  try {
    const data = await connection.query(`
      SELECT 
          ws.*,
          p.product_name AS parent_product_name,
          p.sort_order AS parent_sort_order,
          p.category_id AS parent_category_id,
          p.short_des AS parent_short_des,
          p.slug AS parent_slug,
          p.status AS parent_status
      FROM product_category ws
      LEFT JOIN product p ON ws.product_id = p.product_id
      WHERE ws.status >= 0
    `);
    
    if (data[0].length > 0) {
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


// =========================
const getbyidsubproduct = async (req, res) => {
  try {
    const { category_id } = req.params;
    
    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "ID not found",
      });
    }
    
    const data = await connection.query(`
      SELECT 
          ws.*,
          p.product_name AS parent_product_name,
          p.sort_order AS parent_sort_order,
          p.category_id AS parent_category_id,
          p.short_des AS parent_short_des,
          p.slug AS parent_slug,
          p.status AS parent_status
      FROM product_category ws
      LEFT JOIN product p ON ws.product_id = p.product_id
      WHERE ws.category_id = ?
    `, [category_id]);
    
    if (data[0].length > 0) {
      return res.status(200).json({
        status: true,
        data: data[0][0], 
      });
    } else {
      return res.status(404).json({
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
// =========================
// Create Subproduct
// =========================
const createsubproduct = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
      product_id,
      product_name,
      product_cat_slug,
      sort_order,
      product_image,
      banner_image,
      banner_details_image,
      product_title,
      product_materials,
      product_industries,
      product_size,
      related_products,
      status,
      meta_title,
      meta_des,
    } = req.body;

    const [data] = await connection.query(`
      INSERT INTO product_category
      (
        product_id,
        product_name,
        product_cat_slug,
        sort_order,
        product_image,
        banner_image,
        banner_details_image,
        product_title,
        product_materials,
        product_industries,
        product_size,
        related_products,
        status,
        ip,
        meta_title,
        meta_des
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      product_id,
      product_name,
      product_cat_slug,
      sort_order,
      product_image,
      banner_image,
      banner_details_image,
      product_title,
      product_materials,
      product_industries,
      product_size,
      related_products,
      status,
      clientIP,
      meta_title,
      meta_des,
    ]);

    res.status(201).json({
      status: true,
      message: "Subproduct created successfully",
      category_id: data.insertId,
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// =========================
// Update Subproduct
// =========================
const updatebyidsubproduct = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { category_id } = req.params;
    
    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "ID not provided",
      });
    }

    const {
      product_id,
      product_name,
      product_cat_slug,
      sort_order,
      product_image,
      banner_image,
      banner_details_image,
      product_title,
      product_materials,
      product_industries,
      product_size,
      related_products,
      status,
      meta_title,
      meta_des,
    } = req.body;

    const [data] = await connection.query(`
      UPDATE product_category 
      SET 
        product_id = ?,
        product_name = ?,
        product_cat_slug = ?,
        sort_order = ?,
        product_image = ?,
        banner_image = ?,
        banner_details_image = ?,
        product_title = ?,
        product_materials = ?,
        product_industries = ?,
        product_size = ?,
        related_products = ?,
        status = ?,
        ip = ?,
        meta_title = ?,
        meta_des = ?
      WHERE category_id = ?
    `,
    [
      product_id,
      product_name,
      product_cat_slug,
      sort_order,
      product_image,
      banner_image,
      banner_details_image,
      product_title,
      product_materials,
      product_industries,
      product_size,
      related_products,
      status,
      clientIP,
      meta_title,
      meta_des,
      category_id,
    ]);

    if (data.affectedRows > 0) {
      return res.status(200).json({
        status: true,
        message: "Subproduct updated successfully",
        ip: clientIP,
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "No record found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
// =========================
// Soft Delete
// =========================
const deletebyidsubproduct = async (req, res) => {
  try {
    const { category_id } = req.params;

    if (!category_id) {
      return res.status(400).json({
        status: false,
        message: "ID not present",
      });
    }

    const data = await connection.query(
      "UPDATE product_category SET status = -1 WHERE category_id = ?",
      [category_id]
    );

    if (data[0].affectedRows > 0) {
      return res.status(200).json({
        status: true,
        message: "Deleted successfully",
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// =========================
// Update Status Only
// =========================
const updatebyidsubproductstatus = async (req, res) => {
  try {
    const { category_id } = req.params;
    const { status } = req.body;

    if (!category_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE product_category SET status = ? WHERE category_id = ?",
      [status, category_id]
    );

    if (data[0].changedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Status updated successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Failed to update or no change made",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  getallsubproduct,
  getbyidsubproduct,
  createsubproduct,
  updatebyidsubproduct,
  deletebyidsubproduct,
  updatebyidsubproductstatus,
};
