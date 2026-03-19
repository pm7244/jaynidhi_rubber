const connection = require("../connection");
const { getIP } = require("./clientIP");

const nodemailer = require("nodemailer");

const getallEnquiry = async (req, res) => {
  try {
    const data = await connection.query(
      " SELECT * FROM product_enquiry where enquiry_status >= 0 "
    );

    if (data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
        message: "data fetch successfully.",
      });
    } else {
      res.status(404).json({
        status: false,
        message: "record not found.",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getbyidproductenquiries = async (req, res) => {
  try {
    const { enquiry_id } = req.params;
    if (!enquiry_id) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }
    const data = await connection.query(
      "select * from product_enquiry where enquiry_id = ?",
      [enquiry_id]
    );

    if (data[0][0]?.enquiry_id) {
      return res.status(200).json({
        status: true,
        data: data[0],
      });
    } else {
      return res.status(404).json({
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



const createproductenquiries = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { name, email, phone_no, message, product_name } = req.body; 

    const status = 1;

    const [result] = await connection.query(
      `INSERT INTO product_enquiry 
       (name, email, phone_no, message, ip, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, phone_no, message, clientIP, status]
    );

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER || "pm7244875@gmail.com",
        pass: process.env.EMAIL_PASS || "pifcavvzvzdshmuz"
      }
    });

    // Email to admin
    const mailOptions = {
      from: `"Jaynidhirubber" <${process.env.EMAIL_USER || "pm7244875@gmail.com"}>`,
      to: "pm7244875@gmail.com",
      subject: "New Product Enquiry Received",
      text: `New Product Enquiry Received

Product Name: ${product_name || "N/A"}
Name: ${name}
Email: ${email}
Phone No: ${phone_no}
Message: ${message}
Client IP: ${clientIP}
`
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      status: true,
      message: "Enquiry submitted successfully.",
      data: { enquiry_id: result.insertId },
      ip: clientIP
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message
    });
  }
};





const updatebyidproductenquiries = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { enquiry_id } = req.params;
    if (!enquiry_id) {
      return res.status(400).json({
        status: false,
        message: "Id not present",
      });
    }

    const {
      name,
      email,
      phone_no,
      message,
      page,
      subject,
      enquiry_status,
    } = req.body;
    const data = await connection.query(
      "UPDATE product_enquiry SET  name=?, email=?, phone_no=?, message=?, subject=?, page=?,  enquiry_status=?,ip=? WHERE enquiry_id=?",
      [
        name,
        email,
        phone_no,
        message,
        page,
        subject,
        enquiry_status,
        clientIP,
        enquiry_id,
      ]
    );

    if (data[0].changedRows) {
      return res.status(200).json({
        status: true,
        data: data[0],
        ip: clientIP,
      });
    } else {
      return res.status(404).json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

const deletebyidproductenquiries = async (req, res) => {
  try {
    const { enquiry_id } = req.params;
    if (!enquiry_id) {
      res.status(404).json({
        status: false,
        meaase: "ID not found",
      });
    }

    const data = await connection.query(
      "UPDATE product_enquiry SET  enquiry_status=-1 WHERE enquiry_id=?",
      [enquiry_id]
    );
    if (data[0].affectedRows) {
      return res.status(200).json({
        status: true,
        message: "Deleted successfully",
      });
    } else if (data[0].affectedRows === 0) {
      return res.status(404).json({
        status: false,
        message: "Wrong ID",
      });
    } else {
      return res.status(500).json({
        status: false,
        message: "Failed to delete",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const updatebyidenquirystatus = async (req, res) => {
  try {
    const { enquiry_id } = req.params;
    if (!enquiry_id) {
      return res.status(400).json({
        status: false,
        message: "Id not present",
      });
    }

    const { enquiry_status } = req.body;
    const data = await connection.query(
      "UPDATE product_enquiry SET  enquiry_status=?  WHERE enquiry_id=?",
      [enquiry_status, enquiry_id]
    );

    if (data[0].changedRows) {
      return res.status(200).json({
        status: true,
        message: " data update successfully",
      });
    } else {
      return res.status(500).json({
        status: false,
        message: "Failed to update",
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
  getallEnquiry,
  getbyidproductenquiries,
  createproductenquiries,
  updatebyidproductenquiries,
  deletebyidproductenquiries,
  updatebyidenquirystatus,
};
