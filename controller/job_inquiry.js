// job_inquiry.js
const connection = require("../connection");
const { getIP } = require("./clientIP");
const multer = require("multer");
const nodemailer = require("nodemailer");
const fs = require("fs");
const path = require("path");

// -------------------- Multer Setup --------------------
const uploadPath = path.join(__dirname, "../upload/resumes");
fs.mkdirSync(uploadPath, { recursive: true }); // ensure folder exists

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// -------------------- Get All Job Applications --------------------
const getalljob = async (req, res) => {
  try {
    const data = await connection.query(
      "SELECT * FROM job_inquiry WHERE status >= 0"
    );
    if (data[0].length > 0) {
      res.status(200).json({
        status: true,
        data: data[0],
        message: "Data fetched successfully",
      });
    } else {
      res.status(404).json({ status: false, message: "No records found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Get Job Application By ID --------------------
const getbyidjob = async (req, res) => {
  try {
    const { job_id } = req.params;
    if (!job_id)
      return res.status(400).json({ status: false, message: "Job ID not present" });

    const data = await connection.query(
      "SELECT * FROM job_inquiry WHERE job_id = ?",
      [job_id]
    );

    if (data[0][0]?.job_id) {
      res.status(200).json({ status: true, data: data[0] });
    } else {
      res.status(404).json({ status: false, message: "Job not found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Create Job Application --------------------
const createjob = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { c_id, conName, conEmail, conPhone, conMessage, status } = req.body;

    // Check file upload
    if (!req.file) {
      return res
        .status(400)
        .json({ status: false, message: "Resume file is required" });
    }
    const resume = req.file.filename;

    if (!conName || !conEmail || !conPhone) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    const [result] = await connection.query(
      `INSERT INTO job_inquiry 
       (c_id, conName, conEmail, conPhone, conMessage, resume, ip, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
      [c_id, conName, conEmail, conPhone, conMessage, resume, clientIP, status]
    );

    // Zoho SMTP transporter
    const transporter = nodemailer.createTransport({
      // host: "smtp.zoho.com",
       host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        // user: process.env.EMAIL_USER || "info@cometdigimediasolutions.com",
        // pass: process.env.EMAIL_PASS || "6p1Nu4BDERRy",

        user: process.env.EMAIL_USER || "pkadu5301@gmail.com",
        pass: process.env.EMAIL_PASS || "izynnwsycrgwmqzl",


      },
      tls: {
    rejectUnauthorized: false, 
      }
    });

    // Email to Admin
    const adminMail = {
      from: `"Comet Digimedia Solutions" <${
        process.env.EMAIL_USER || "pkadu5301@gmail.com"
      }>`,
      to: "pkadu5301@gmail.com",
      replyTo: conEmail, // applicant conEmail as reply-to
      subject: "New Job Application Received",
      text: `A new job application has been submitted:

Job ID: ${c_id}
Name: ${conName}
Email: ${conEmail}
Phone: ${conPhone}
Experience: ${conMessage || "N/A"}
Resume filename: ${resume}

`,
      attachments: [
        {
          filename: req.file.originalname,
          path: path.join(__dirname, "../upload/resumes", resume),
          contentType: req.file.mimetype,
        },
      ],
    };

    // Confirmation conEmail to applicant
    const userMail = {
      from: `"Dhruv Agencies" <${
        process.env.EMAIL_USER || "pkadu5301@gmail.com"
      }>`,
      to: conEmail,
      subject: "Your Job Application has been received!",
      text: `Hello ${conName},

Thank you for applying at Dhruv Agencies. We have received your job application and our HR team will review it shortly.

Here are the details you submitted:
------------------------------------
Job ID: ${c_id}
Name: ${conName}
Email: ${conEmail}
Phone: ${conPhone}
Experience: ${conMessage || "N/A"}
------------------------------------

Best Regards,  
Comet Digimedia Solutions HR Team`,
      attachments: [
        {
          filename: req.file.originalname,
          path: path.join(__dirname, "../upload/resumes", resume),
          contentType: req.file.mimetype,
        },
      ],
    };

    await transporter.sendMail(adminMail);
    await transporter.sendMail(userMail);

    res.status(200).json({
      status: true,
      message: "Job application submitted successfully. Admin and applicant notified.",
      insertId: result.insertId,
      ip: clientIP,
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Update Job Application By ID --------------------
const updatebyidjob = async (req, res) => {
  try {
    const clientIP = getIP(req);
    const { job_id } = req.params;
    if (!job_id)
      return res.status(400).json({ status: false, message: "Job ID not present" });

    const { conName, conEmail, conPhone, conMessage, status } = req.body;
    const resume = req.file ? req.file.filename : null;

    const query = resume
      ? `UPDATE job_inquiry SET conName=?, conEmail=?, conPhone=?, conMessage=?, resume=?, ip=?, status=? WHERE job_id=?`
      : `UPDATE job_inquiry SET conName=?, conEmail=?, conPhone=?, conMessage=?,  ip=?, status=? WHERE job_id=?`;

    const values = resume
      ? [conName, conEmail, conPhone, conMessage, resume, clientIP, status, job_id]
      : [conName, conEmail, conPhone, conMessage, clientIP, status, job_id];

    const [result] = await connection.query(query, values);

    if (result.changedRows) {
      res
        .status(200)
        .json({ status: true, message: "Job application updated successfully", ip: clientIP });
    } else if (result.affectedRows === 0) {
      res.status(404).json({ status: false, message: "Wrong ID" });
    } else {
      res.status(500).json({ status: false, message: "Failed to update" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Delete Job Application By ID --------------------
const deletebyidjob = async (req, res) => {
  try {
    const { job_id } = req.params;
    if (!job_id)
      return res.status(400).json({ status: false, message: "Job ID not present" });

    const data = await connection.query(
      "UPDATE job_inquiry SET status=-1 WHERE job_id=?",
      [job_id]
    );

    if (data[0].affectedRows) {
      res.status(200).json({ status: true, message: "Deleted successfully" });
    } else if (data[0].affectedRows === 0) {
      res.status(404).json({ status: false, message: "Wrong ID" });
    } else {
      res.status(500).json({ status: false, message: "Failed to delete" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Update Job Status By ID --------------------
const updatebyidjobstatus = async (req, res) => {
  try {
    const { job_id } = req.params;
    const { status } = req.body;
    if (!job_id)
      return res.status(400).json({ status: false, message: "Job ID not present" });

    const data = await connection.query("UPDATE job_inquiry SET status=? WHERE job_id=?", [
      status,
      job_id,
    ]);

    if (data[0].changedRows) {
      res.status(200).json({ status: true, message: "Status updated successfully" });
    } else if (data[0].affectedRows === 0) {
      res.status(404).json({ status: false, message: "Wrong ID" });
    } else {
      res.status(500).json({ status: false, message: "Failed to update" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};

// -------------------- Export --------------------
module.exports = {
  getalljob,
  getbyidjob,
  createjob,
  updatebyidjob,
  deletebyidjob,
  updatebyidjobstatus,
  upload,
};
