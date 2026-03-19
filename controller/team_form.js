const connection = require("../connection");
const { getIP } = require("../controller/clientIP");
const nodemailer = require("nodemailer"); 

const multer = require("multer");
const path = require("path");
const fs = require("fs");



// -------------------- Multer Setup --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = "/resumes";
    // Ensure directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `resume_${Date.now()}_${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const upload = multer({ 
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
    }
  }
});



const getallteam_form = async (req, res) => {
  try {
const [rows] = await connection.query(
  "SELECT * FROM team_form WHERE status >= 0"
);

    if (rows.length > 0) {
      res.status(200).json({
        status: true,
        data: rows,
        message: "Team form records fetched successfully."
      });
    } else {
      res.status(404).json({
        status: false,
        message: "No records found."
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Internal server error.",
      error: error.message
    });
  }
};


const getbyidteam_form = async (req, res) => {
  try {
    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const data = await connection.query(
      "select * from team_form where t_id  = ?",
      [t_id]
    );
    if (data[0][0]?.t_id) {
      return res.json({
        status: true,
        data: data[0],
      });
    } else {
      return res.json({
        status: false,
        message: "Id not present",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: false,
      error: error.message,
    });
  }
};

// const createteam_form = async (req, res) => {
//   try {
//     const clientIP = getIP(req);

//     const { name, email, phone, subject, status } = req.body;

//     const data = await connection.query(
//       "INSERT INTO team_form (name,email,phone,subject,ip,status) VALUES (?,?,?,?,?,?)",
//       [name, email, phone, subject, clientIP, status]
//     );

//     res.status(200).json({
//       status: true,
//       data: data[0],
//       ip: clientIP,
//     });
//   } catch (error) {
//     res.json({
//       error: error.message,
//     });
//   }
// };

// const createteam_form = async (req, res) => {
//   try {
//     const clientIP = getIP(req);

//     const { name, email, phone, subject, status } = req.body;

//     // 1. Save to DB
//     const data = await connection.query(
//       "INSERT INTO team_form (name,email,phone,subject,ip,status) VALUES (?,?,?,?,?,?)",
//       [name, email, phone, subject, clientIP, status]
//     );

//     // 2. Setup Nodemailer transporter
//     const transporter = nodemailer.createTransport({
//       host: "smtp.gmail.com",   // or your SMTP server
//       port: 587,
//       secure: false,
//       auth: {
//         user: "your-email@gmail.com",   // 🔹 your email
//         pass: "your-app-password",      // 🔹 app password (not normal password)
//       },
//     });

//     // 3. Define email content
//     const mailOptions = {
//       from: "Website Contact" <your-email@gmail.com>,
//       to: "your-email@gmail.com",  // 🔹 where you want to receive form submissions
//       subject: "New Contact Form Submission",
//       html: `
//         <h3>New Contact Form Submission</h3>
//         <p><strong>Name:</strong> ${name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Message:</strong> ${subject}</p>
//         <p><strong>IP:</strong> ${clientIP}</p>
//       `,
//     };

//     // 4. Send email
//     await transporter.sendMail(mailOptions);

//     res.status(200).json({
//       status: true,
//       message: "Contact form submitted successfully and email sent",
//       data: data[0],
//       ip: clientIP,
//     });
//   } catch (error) {
//     res.status(500).json({
//       status: false,
//       error: error.message,
//     });
//   }
// };


const createteam_form = async (req, res) => {
  try {
    console.log('=== TEAM FORM SUBMISSION ===');
    // console.log('Request body:', req.body);
    // console.log('Request file:', req.file);
    
    const clientIP = getIP(req);
    const { name, email, phone, message } = req.body;
    const resume = req.file ? req.file.filename : null;
    const subject = message || ''; // Map message to subject for database
    const status = 1; // default ACTIVE

    console.log('Parsed data:', { name, email, phone, resume, subject, clientIP, status });

    // ===== Validation =====
    if (!name || !email || !phone || !resume) {
      console.log('Missing required fields:', { name, email, phone, resume });
      return res.status(400).json({
        status: false,
        message: "Name, email, phone, and resume are required."
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: false,
        message: "Invalid email format."
      });
    }

    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        status: false,
        message: "Phone number must be 10 digits."
      });
    }

    // ===== Insert into DB =====
    // console.log('Attempting database insert...');
    const [result] = await connection.query(
      "INSERT INTO team_form (name, email, phone, resume, subject, ip, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, email, phone, resume, subject, clientIP, status]
    );
    // console.log('Database insert successful:', result.insertId);

    // ===== Send Email =====
    try {
      // console.log('Attempting to send email...');
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER || "info@creocomposites.com",
          pass: process.env.EMAIL_PASS || "acbfstxjsnctvqge"
        }
      });

      const mailOptions = {
        from: `"Creo Composites" <${process.env.EMAIL_USER || "info@creocomposites.com"}>`,
        to: "info@creocomposites.com",
        subject: "New Team Form Submission",
        text: `A new team form has been submitted:

Name: ${name}
Email: ${email}
Phone: ${phone}
Resume: ${resume}
Message: ${subject || 'No message provided'}
Client IP: ${clientIP}
`
      };

      await transporter.sendMail(mailOptions);
      console.log('Email sent successfully');
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message);
      // Continue anyway - don't fail the whole process
    }

    // ===== Response =====
    console.log('Sending success response...');
    res.status(200).json({
      status: true,
      message: "Application submitted successfully!",
      data: {
        id: result.insertId,
        name: name,
        email: email
      }
    });
    console.log('Response sent successfully');

  } catch (error) {
    console.error('=== TEAM FORM ERROR ===');
    console.error('Error details:', error);
    console.error('Stack trace:', error.stack);
    res.status(500).json({
      status: false,
      message: "Internal server error. Please try again later.",
      error: error.message
    });
  }
};



const updatebyidteam_form = async (req, res) => {
  try {
    const clientIP = getIP(req);

    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }

    const { name, email, phone, resume, subject, status } = req.body;  // Added resume

    const [data] = await connection.query(
      "UPDATE team_form SET name=?, email=?, phone=?, resume=?, subject=?, ip=?, status=? WHERE t_id=?",
      [name, email, phone, resume, subject, clientIP, status, t_id]
    );

    if (data.changedRows) {
      return res.json({
        status: true,
        data,
        ip: clientIP,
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







const deletebyidteam_form = async (req, res) => {
  try {
     const clientIP = getIP(req);
     
      const { t_id } = req.params;
      if (!t_id) {
          return res.status(404).json({
              status: false,
              message: "id not found"
          });
      }

      const data = await connection.query("update team_form set status=-1 WHERE t_id=?", [t_id ]);

      if (data[0].affectedRows) {
          return res.json({
              status: true,
              ip:clientIP,
              message: " Deleted successfully"
          });
      }
       else {
          return res.json({
              status: false,
              message: "Failed to delete"
          });
      }
  } catch (error) {
      return res.json({
          status: false,
          error: error.message
      });
  }
}




const updatebyidassociateteam_formtatus = async (req, res) => {
  try {
    const { t_id } = req.params;
    if (!t_id) {
      return res.status(404).json({
        status: false,
        message: "id not found",
      });
    }
    const { status } = req.body;
    const data = await connection.query(
      "update team_form set status=? where t_id=?",
      [status, t_id]
    );

    if (data[0].changedRows) {
      return res.json({
        status: true,
        message: "data Update successfully",
      });
    } else {
      return res.json({
        status: false,
        message: "Failed to update",
      });
    }
  } catch (error) {
    return res.json({
      error: error.message,
    });
  }
};

module.exports = {
  getallteam_form,
  getbyidteam_form,
  createteam_form,
  updatebyidteam_form,
  deletebyidteam_form,
  updatebyidassociateteam_formtatus,
  upload, // Export the multer upload middleware
};