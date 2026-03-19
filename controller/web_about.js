const connection = require("../connection");
const { getIP } = require("./clientIP");

// ✅ Get all records
const getallabout = async (req, res) => {
  try {
    const [data] = await connection.query(
      "SELECT * FROM web_about WHERE status >= 0"
    );

    if (data.length > 0) {
      res.status(200).json({
        status: true,
        data,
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

// ✅ Get by ID
const getbyidabout = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [data] = await connection.query("SELECT * FROM web_about WHERE id = ?", [id]);

    if (data.length > 0) {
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

//  Create new record
const createabout = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const {
      banner_image,
      breadcrumb,
      about_heading,
      about_image,
      about_title,
      about_des,
      about_tag,
      mv_heading,
      mv_title,
      mission_title,
      mission_des,
      mission_image,     
      vision_title,
      vision_des,
      vision_image,     
      meta_title,
      meta_des,
      status
    } = req.body;

    const [data] = await connection.query(
      `INSERT INTO web_about
      (
        banner_image, breadcrumb, about_heading, about_image,
        about_title, about_des, about_tag,
        mv_heading, mv_title,
        mission_title, mission_des, mission_image,
        vision_title, vision_des, vision_image,
        meta_title, meta_des, status, ip
      )
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        banner_image,
        breadcrumb,
        about_heading,
        about_image,
        about_title,
        about_des,
        about_tag,
        mv_heading,
        mv_title,
        mission_title,
        mission_des,
        mission_image,  
        vision_title,
        vision_des,
        vision_image,      
        meta_title,
        meta_des,
        status,
        clientIP
      ]
    );

    res.status(200).json({
      status: true,
      message: "Record inserted successfully",
      data
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};


//  Update by ID
const updatebyidabout = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { id } = req.params;

    const {
      banner_image,
      breadcrumb,
      about_heading,
      about_image,
      about_title,
      about_des,
      about_tag,
      mv_heading,
      mv_title,
      mission_title,
      mission_des,
      mission_image,     
      vision_title,
      vision_des,
      vision_image,      
      meta_title,
      meta_des,
      status
    } = req.body;

    const [data] = await connection.query(
      `UPDATE web_about SET
        banner_image=?,
        breadcrumb=?,
        about_heading=?,
        about_image=?,
        about_title=?,
        about_des=?,
        about_tag=?,
        mv_heading=?,
        mv_title=?,
        mission_title=?,
        mission_des=?,
        mission_image=?,  
        vision_title=?,
        vision_des=?,
        vision_image=?,    
        meta_title=?,
        meta_des=?,
        status=?,
        ip=?
      WHERE id=?`,
      [
        banner_image,
        breadcrumb,
        about_heading,
        about_image,
        about_title,
        about_des,
        about_tag,
        mv_heading,
        mv_title,
        mission_title,
        mission_des,
        mission_image,    
        vision_title,
        vision_des,
        vision_image, 
        meta_title,
        meta_des,
        status,
        clientIP,
        id
      ]
    );

    res.json({
      status: true,
      message: "Record updated successfully",
      data
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};

const deletebyidabout = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) throw new Error("ID not provided");

    const [data] = await connection.query(
      "UPDATE web_about SET status=-1 WHERE id=?",
      [id]
    );

    if (data.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Record deleted successfully",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "Invalid ID or record not found",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// ✅ Update only status by ID
const updatebyidaboutstatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id) {
      return res.status(404).json({
        status: false,
        message: "ID not found",
      });
    }

    const [data] = await connection.query(
      "UPDATE web_about SET status=? WHERE id=?",
      [status, id]
    );

    if (data.affectedRows > 0) {
      res.status(200).json({
        status: true,
        message: "Status updated successfully",
      });
    } else {
      res.status(404).json({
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
  getallabout,
  getbyidabout,
  createabout,
  updatebyidabout,
  deletebyidabout,
  updatebyidaboutstatus,
};
