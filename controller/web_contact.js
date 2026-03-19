const connection = require("../connection");
const { getIP } = require("./clientIP");

const getallwebcontact = async (req, res) => {
  try {
    const [rows] = await connection.query(
      "select * from web_contact where status >= 0"
    );

    if (rows.length > 0) {
      // Parse contact_banner_image for each record
      const parsedData = rows.map(item => ({
        ...item,
        contact_banner_image: item.contact_banner_image
          ? JSON.parse(item.contact_banner_image)
          : [],
      }));

      res.status(200).json({
        status: true,
        data: parsedData,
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

const getbyidwebcontact = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const [rows] = await connection.query(
      "select * from web_contact where c_id = ?",
      [c_id]
    );

    if (rows.length > 0) {
      // Parse the JSON field here too
      const parsedItem = {
        ...rows[0],
        contact_banner_image: rows[0].contact_banner_image
          ? JSON.parse(rows[0].contact_banner_image)
          : [],
      };

      return res.json({
        status: true,
        data: [parsedItem],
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


const createwebcontact = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const {
      banner_image,
      breadcrumb,
      contact_title,
      form_heading,
      form_title,
      map,
      meta_title,
      meta_des,
      status
    } = req.body;
    const [data] = await connection.query(
      `INSERT INTO web_contact
      (banner_image, breadcrumb, contact_title, form_heading, form_title, map, meta_title, meta_des, status, ip)
      VALUES (?,?,?,?,?,?,?,?,?,?)`,
      [
        banner_image,
        breadcrumb,
        contact_title,
        form_heading,
        form_title,
        map,
        meta_title,
        meta_des,
        status,
        clientIP
      ]
    );
    res.status(200).json({
      status: true,
      message: "Record inserted successfully",
      data,
      ip: clientIP
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

const updatebyidwebcontact = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { c_id } = req.params;
    if (!c_id) {
      return res.status(404).json({
        status: false,
        message: "ID not found"
      });
    }
    const {
      banner_image,
      breadcrumb,
      contact_title,
      form_heading,
      form_title,
      map,
      meta_title,
      meta_des,
      status
    } = req.body;
    const [data] = await connection.query(
      `UPDATE web_contact SET
        banner_image=?,
        breadcrumb=?,
        contact_title=?,
        form_heading=?,
        form_title=?,
        map=?,
        meta_title=?,
        meta_des=?,
        status=?,
        ip=?
       WHERE c_id=?`,
      [
        banner_image,
        breadcrumb,
        contact_title,
        form_heading,
        form_title,
        map,
        meta_title,
        meta_des,
        status,
        clientIP,
        c_id
      ]
    );
    if (data.affectedRows > 0) {
      return res.json({
        status: true,
        message: "Record updated successfully",
        ip: clientIP
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "No record found"
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};


const deletebyidwebcontact = async (req, res) => {
  try {
    const { c_id } = req.params;
    if (!c_id) {
      res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const data = await connection.query("update web_contact set status=-1 WHERE c_id=?", [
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

const updatebyidwebcontactstatus = async (req, res) => {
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
      "update web_contact set status=? where c_id=?",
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
  getallwebcontact,
  getbyidwebcontact,
  createwebcontact,
  updatebyidwebcontact,
  deletebyidwebcontact,
  updatebyidwebcontactstatus,
};
