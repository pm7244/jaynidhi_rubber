const connection = require("../connection");
const { getIP } = require("../controller/clientIP");

// Get All Sliders
const getallslider = async (req, res) => {
  try {
    const data = await connection.query(
      "SELECT * FROM web_slider WHERE status >= 0"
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

// Get Slider by ID
const getbyidslider = async (req, res) => {
  try {
    const { slider_id } = req.params;
    if (!slider_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "SELECT * FROM web_slider WHERE slider_id = ?",
      [slider_id]
    );

    if (data[0][0]?.slider_id) {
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

// Create Slider
const createslider = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      title,
      subtitle,
      image,
      status
    } = req.body;

    const [result] = await connection.query(
      `INSERT INTO web_slider 
        (title, subtitle, image, status, ip) 
       VALUES (?, ?, ?, ?, ?)`,
      [
        title,
        subtitle,
        image,
        status,
        clientIP
      ]
    );

    res.status(200).json({
      status: true,
      message: "Slider created successfully",
      slider_id: result.insertId,
      ip: clientIP
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

// Update Slider by ID
const updatebyidslider = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { slider_id } = req.params;

    if (!slider_id) {
      return res.status(400).json({
        status: false,
        message: "Slider ID not provided"
      });
    }

    const {
      title,
      subtitle,
      image,
      status
    } = req.body;

    const [result] = await connection.query(
      `UPDATE web_slider SET
        title = ?,
        subtitle = ?,
        image = ?,
        status = ?,
        ip = ?
       WHERE slider_id = ?`,
      [
        title,
        subtitle,
        image,
        status,
        clientIP,
        slider_id
      ]
    );

    if (result.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Slider updated successfully"
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Slider not found"
      });
    }

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

// Delete Slider (Soft Delete)
const deletebyidslider = async (req, res) => {
  try {
    const { slider_id } = req.params;
    if (!slider_id) {
      return res.status(400).json({
        status: false,
        message: "ID not present",
      });
    }

    const data = await connection.query(
      "UPDATE web_slider SET status = -1 WHERE slider_id = ?",
      [slider_id]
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

// Update Slider Status Only
const updatebyidsliderstatus = async (req, res) => {
  try {
    const { slider_id } = req.params;
    const { status } = req.body;

    if (!slider_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE web_slider SET status = ? WHERE slider_id = ?",
      [status, slider_id]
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
  getallslider,
  getbyidslider,
  createslider,
  updatebyidslider,
  deletebyidslider,
  updatebyidsliderstatus,
};
