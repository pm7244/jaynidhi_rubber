const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

// Get All webinfrastructures
const getallwebinfrastructure = async (req, res) => {
  try {
    const data = await connection.query(
      "SELECT * FROM web_infrastructure WHERE status >= 0"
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

// Get webinfrastructure by ID
const getbyidwebinfrastructure = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "SELECT * FROM web_infrastructure WHERE id = ?",
      [id]
    );

    if (data[0][0]?.id) {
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

// Create webinfrastructure
const createwebinfrastructure = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      banner_image,
      breadcrumb,
      infrastructure_heading,
      infrastructure_title,
      meta_title,
      meta_des,
      status
    } = req.body;

    const [result] = await connection.query(
      `INSERT INTO web_infrastructure
       (banner_image, breadcrumb, infrastructure_heading, infrastructure_title, meta_title, meta_des, status, ip)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        banner_image,
        breadcrumb,
        infrastructure_heading,
        infrastructure_title,
        meta_title,
        meta_des,
        status,
        clientIP
      ]
    );

    res.status(200).json({
      status: true,
      message: "Web infrastructure created successfully",
      id: result.insertId,
      ip: clientIP
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

// Update webinfrastructure by ID
const updatebyidwebinfrastructure = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        status: false,
        message: "ID not provided"
      });
    }

    const {
      banner_image,
      breadcrumb,
      infrastructure_heading,
      infrastructure_title,
      meta_title,
      meta_des,
      status
    } = req.body;

    const [result] = await connection.query(
      `UPDATE web_infrastructure SET
        banner_image = ?,
        breadcrumb = ?,
        infrastructure_heading = ?,
        infrastructure_title = ?,
        meta_title = ?,
        meta_des = ?,
        status = ?,
        ip = ?
       WHERE id = ?`,
      [
        banner_image,
        breadcrumb,
        infrastructure_heading,
        infrastructure_title,
        meta_title,
        meta_des,
        status,
        clientIP,
        id
      ]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Web infrastructure updated successfully",
        ip: clientIP
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Record not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

// Delete webinfrastructure (Soft Delete)
const deletebyidwebinfrastructure = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({
        status: false,
        message: "ID not present",
      });
    }

    const data = await connection.query(
      "UPDATE web_infrastructure SET status = -1 WHERE id = ?",
      [id]
    );

    if (data[0].affectedRows) {
      return res.json({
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
    res.json({
      status: false,
      error: error.message,
    });
  }
};

// Update webinfrastructure Status Only
const updatebyidwebinfrastructurestatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_infrastructure SET status = ? WHERE id = ?",
      [status, id]
    );

    if (data[0].changedRows) {
      res.status(200).json({
        status: true,
        message: "Status updated successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Failed to update",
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
  getallwebinfrastructure,
  getbyidwebinfrastructure,
  createwebinfrastructure,
  updatebyidwebinfrastructure,
  deletebyidwebinfrastructure,
  updatebyidwebinfrastructurestatus,
};
