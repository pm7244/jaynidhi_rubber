const connection = require("../connection");
const { getIP } = require("./clientIP");


const getallwebproduct = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "SELECT * FROM web_product WHERE status >= 0"
    );

    if (rows.length > 0) {
      res.status(200).json({
        status: true,
        data: rows,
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



const getbyidwebproduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [rows] = await connection.query(
      "SELECT * FROM web_product WHERE id = ?",
      [id]
    );

    if (rows.length > 0) {
      res.json({
        status: true,
        data: rows[0],
      });
    } else {
      res.json({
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

const createwebproduct = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { 
      banner_image, 
      breadcrumb, 
      
      product_heading, 
      product_title, 
      meta_title, 
      meta_des, 
      status 
    } = req.body;

    const [result] = await connection.query(
      `INSERT INTO web_product 
       (banner_image, breadcrumb, product_heading, product_title, meta_title, meta_des, status, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [banner_image, breadcrumb, product_heading, product_title, meta_title, meta_des, status, clientIP]
    );

    res.status(200).json({
      status: true,
      message: "Record inserted successfully",
      inserted_id: result.insertId,
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};


const updatebyidwebproduct = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { 
      banner_image, 
      breadcrumb, 
      
      product_heading, 
      product_title, 
      meta_title, 
      meta_des, 
      status 
    } = req.body;

    const [result] = await connection.query(
      `UPDATE web_product 
       SET banner_image=?, breadcrumb=?, product_heading=?, product_title=?, meta_title=?, meta_des=?, status=?, ip=? 
       WHERE id=?`,
      [banner_image, breadcrumb, product_heading, product_title, meta_title, meta_des, status, clientIP, id]
    );

    if (result.affectedRows > 0) {
      res.json({
        status: true,
        message: "Data updated successfully",
        ip: clientIP,
      });
    } else {
      res.status(404).json({
        status: false,
        message: "No record found or no changes made",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};


const deletebyidwebproduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [result] = await connection.query(
      "UPDATE web_product SET status = -1, updated_at = NOW() WHERE id = ?",
      [id]
    );

    if (result.affectedRows) {
      res.json({
        status: true,
        message: "Record deleted successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Wrong ID or record not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebproductstatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [result] = await connection.query(
      "UPDATE web_product SET status = ?, updated_at = NOW() WHERE id = ?",
      [status, id]
    );

    if (result.changedRows) {
      res.json({
        status: true,
        message: "Status updated successfully",
      });
    } else {
      res.json({
        status: false,
        message: "Failed to update status",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

module.exports = {
  getallwebproduct,
  getbyidwebproduct,
  createwebproduct,
  updatebyidwebproduct,
  updatebyidwebproductstatus,
  deletebyidwebproduct,
};
