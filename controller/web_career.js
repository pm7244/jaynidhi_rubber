const connection = require("../connection");
const { getIP } = require("./clientIP");

const getallwebcareer = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "SELECT * FROM web_career WHERE status >= 0"
    );

    if (!rows.length) {
      return res.status(404).json({
        status: false,
        message: "Record not found",
      });
    }

    res.status(200).json({
      status: true,
      data: rows, // career_banner_image stays as string
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const getbyidwebcareer = async (req, res) => {
  try {
    const { c_id } = req.params;

    const [rows] = await connection.query(
      "SELECT * FROM web_career WHERE c_id = ?",
      [c_id]
    );

    if (!rows.length) {
      return res.json({
        status: false,
        message: "Record not found",
      });
    }

    res.json({
      status: true,
      data: [rows[0]], // career_banner_image stays as string
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const createwebcareer = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
      career_banner_image,
      page_title,
      breadcrum,
      page_tagline,
      tagline_des,
      form_title,
      meta_title,
      meta_des,
      status = 1,
    } = req.body;

    const [result] = await connection.query(
      `INSERT INTO web_career
      (career_banner_image, page_title, breadcrum, page_tagline, tagline_des, form_title, meta_title, meta_des, status, ip)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        career_banner_image,
        page_title,
        breadcrum,
        page_tagline,
        tagline_des,
        form_title,
        meta_title,
        meta_des,
        status,
        clientIP,
      ]
    );

    res.json({
      status: true,
      message: "Created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};


const updatebyidwebcareer = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { c_id } = req.params;

    const {
      career_banner_image,
      page_title,
      breadcrum,
      page_tagline,
      tagline_des,
      form_title,
      meta_title,
      meta_des,
      status,
    } = req.body;

    const [result] = await connection.query(
      `UPDATE web_career SET
        career_banner_image = ?,
        page_title = ?,
        breadcrum = ?,
        page_tagline = ?,
        tagline_des = ?,
        form_title = ?,
        meta_title = ?,
        meta_des = ?,
        status = ?,
        ip = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE c_id = ?`,
      [
        career_banner_image,
        page_title,
        breadcrum,
        page_tagline,
        tagline_des,
        form_title,
        meta_title,
        meta_des,
        status,
        clientIP,
        c_id,
      ]
    );

    res.json({
      status: result.changedRows > 0,
      message: result.changedRows ? "Updated successfully" : "No changes made",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const deletebyidwebcareer = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query("update web_career set status=-1 WHERE c_id=?", [
      c_id,
    ]);

    if (data[0].affectedRows) {
      return res.json({
        status: true,
        message: " Deleted successfully",
      });
    } else if (data[0].affectedRows === 0) {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to delete",
      });
    }
  } catch (error) {
    res.json({
      status: false,
      error: error.message,
    });
  }
};

const updatebyidwebcareerstatus = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const { status } = req.body;

    const data = await connection.query(
      "update web_career set status=? where c_id=?",
      [status, c_id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "status updated successfully",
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

module.exports = {
  getallwebcareer,
  getbyidwebcareer,
  createwebcareer,
  updatebyidwebcareer,
  deletebyidwebcareer,
  updatebyidwebcareerstatus,
};
