
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mysql = require("mysql2");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

// ======================================
// MIDDLEWARE
// ======================================

app.use(cors());
app.use(express.json());

// ======================================
// MYSQL DATABASE CONNECTION
// ======================================


const sslEnabled = process.env.TIDB_ENABLE_SSL === "true";

console.log("TiDB TLS enabled:", sslEnabled);

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "eduvault",
  port: Number(process.env.DB_PORT || 4000),
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,

  ssl: sslEnabled
    ? { minVersion: "TLSv1.2" }
    : undefined
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ MYSQL CONNECTION ERROR:", err.message);
  } else {
    console.log("✅ MySQL Connected Successfully");
    connection.release();
  }
});
// ======================================
// FACULTY AUTHENTICATION MIDDLEWARE
// ======================================

const authenticateFaculty = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Please login as faculty"
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.facultyId = decoded.facultyDbId;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login session"
    });
  }
};

// ======================================
// CLOUDINARY CONFIGURATION
// ======================================

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// ======================================
// CLOUDINARY STORAGE
// ======================================

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "EduVault",
    resource_type: "auto",
    allowed_formats: [
      "jpg",
      "jpeg",
      "png",
      "pdf",
      "doc",
      "docx",
      "ppt",
      "pptx"
    ]
  }
});

const upload = multer({
  storage: storage
});
// ======================================
// FACULTY REGISTRATION
// ======================================

app.post("/faculty/register", async (req, res) => {
  try {
    const {
      fullName,
      facultyId,
      email,
      department,
      password
    } = req.body;

    if (!fullName || !facultyId || !email || !department || !password) {
      return res.status(400).json({
        message: "Please fill all fields"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters"
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO faculty
      (full_name, faculty_id, email, department, password_hash)
      VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        fullName.trim(),
        facultyId.trim(),
        email.trim().toLowerCase(),
        department.trim(),
        passwordHash
      ],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              message: "Faculty ID or email already registered"
            });
          }

          console.error("REGISTRATION ERROR:", err);

          return res.status(500).json({
            message: "Registration failed"
          });
        }

        res.status(201).json({
          message: "Faculty registered successfully"
        });
      }
    );

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error"
    });
  }
});
// ======================================
// FACULTY LOGIN
// ======================================

app.post("/faculty/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required"
    });
  }

  const sql = "SELECT * FROM faculty WHERE email = ?";

  db.query(sql, [email.trim().toLowerCase()], async (err, results) => {
    if (err) {
      return res.status(500).json({
        message: "Login failed"
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const faculty = results[0];

    try {
      const validPassword = await bcrypt.compare(
        password,
        faculty.password_hash
      );

      if (!validPassword) {
        return res.status(401).json({
          message: "Invalid email or password"
        });
      }

      const token = jwt.sign(
        { facultyDbId: faculty.id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.json({
        message: "Login successful",
        token,
        faculty: {
          id: faculty.id,
          fullName: faculty.full_name,
          facultyId: faculty.faculty_id,
          email: faculty.email,
          department: faculty.department
        }
      });

    } catch (error) {
      res.status(500).json({
        message: "Login error"
      });
    }
  });
});// ======================================
// GET LOGGED-IN FACULTY MATERIALS
// ======================================

app.get("/faculty/materials", authenticateFaculty, (req, res) => {

  const sql = `
    SELECT * FROM materials
    WHERE faculty_id = ?
    ORDER BY timestamp DESC
  `;

  db.query(sql, [req.facultyId], (err, results) => {

    if (err) {
      console.error("FACULTY MATERIALS ERROR:", err);

      return res.status(500).json({
        message: "Failed to fetch faculty materials"
      });
    }

    res.status(200).json(results);
  });
});
// ======================================
// HOME ROUTE
// ======================================

app.get("/", (req, res) => {
  res.send("EduVault API is running successfully!");
});

// ======================================
// GET ALL MATERIALS
// ======================================

app.get("/materials", (req, res) => {
  const sql = "SELECT * FROM materials ORDER BY timestamp DESC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ GET MATERIALS ERROR:", err.message);

      return res.status(500).json({
        message: "Failed to fetch materials",
        error: err.message
      });
    }

    res.status(200).json(results);
  });
});

// ======================================
// UPLOAD MATERIAL
// ======================================

app.post("/upload", authenticateFaculty, (req, res) => {

  upload.single("file")(req, res, (uploadError) => {

    // Cloudinary or Multer error
    if (uploadError) {
      console.error("❌ CLOUDINARY / MULTER ERROR:", uploadError);

      return res.status(500).json({
        message: "File upload failed",
        error: uploadError.message
      });
    }

    // Check whether file was received
    if (!req.file) {
      console.error("❌ No file received");

      return res.status(400).json({
        message: "Please select a file to upload"
      });
    }

    const { title, category, description } = req.body;

    // Check required fields
    if (!title || !category) {
      console.error("❌ Missing title or category");

      return res.status(400).json({
        message: "Title and category are required"
      });
    }

    console.log("✅ File uploaded to Cloudinary:", req.file.path);

    const fileUrl = req.file.path;
    const publicId = req.file.filename;

   const sql = `
  INSERT INTO materials
  (title, category, file_url, public_id, description, timestamp, faculty_id)
  VALUES (?, ?, ?, ?, ?, NOW(), ?)
`;
    db.query(
      sql,
      [
        title,
        category,
        fileUrl,
        publicId,
        description || "",
        req.facultyId
      ],
      (dbError, result) => {

        // MySQL insertion error
        if (dbError) {
          console.error("❌ MYSQL INSERT ERROR:", dbError);

          return res.status(500).json({
            message: "File uploaded but database insertion failed",
            error: dbError.message
          });
        }

        console.log("✅ Material saved in MySQL. ID:", result.insertId);

        res.status(201).json({
          message: "Material uploaded successfully",
          id: result.insertId,
          file_url: fileUrl,
          public_id: publicId
        });
      }
    );
  });
});

// ======================================
// DELETE MATERIAL
// ======================================

app.delete("/materials/:id", authenticateFaculty, (req, res) => {

  const { id } = req.params;

  const sql = `
  DELETE FROM materials
  WHERE id = ? AND faculty_id = ?
`;

 db.query(sql, [id, req.facultyId], (err, result) => {

    if (err) {
      console.error("❌ DELETE MATERIAL ERROR:", err.message);

      return res.status(500).json({
        message: "Failed to delete material",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Material not found"
      });
    }

    res.status(200).json({
      message: "Material deleted successfully"
    });
  });
});

// ======================================
// SAVE CONTACT MESSAGE
// ======================================

app.post("/contact", (req, res) => {

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      message: "Please provide name, email and message"
    });
  }

  const sql = `
    INSERT INTO contact_messages (name, email, message)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [name, email, message], (err, result) => {

    if (err) {
      console.error("❌ CONTACT INSERT ERROR:", err.message);

      return res.status(500).json({
        message: "Failed to submit contact message",
        error: err.message
      });
    }

    res.status(201).json({
      message: "Contact message submitted successfully",
      id: result.insertId
    });
  });
});

// ======================================
// GET CONTACT MESSAGES
// ======================================

app.get("/contact", (req, res) => {

  const sql = `
    SELECT * FROM contact_messages
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, results) => {

    if (err) {
      console.error("❌ GET CONTACT ERROR:", err.message);

      return res.status(500).json({
        message: "Failed to fetch contact messages",
        error: err.message
      });
    }

    res.status(200).json(results);
  });
});

// ======================================
// DELETE CONTACT MESSAGE
// ======================================

app.delete("/contact/:id", (req, res) => {

  const { id } = req.params;

  const sql = "DELETE FROM contact_messages WHERE id = ?";

  db.query(sql, [id], (err, result) => {

    if (err) {
      console.error("❌ DELETE CONTACT ERROR:", err.message);

      return res.status(500).json({
        message: "Failed to delete contact message",
        error: err.message
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Contact message not found"
      });
    }

    res.status(200).json({
      message: "Contact message deleted successfully"
    });
  });
});

// ======================================
// SERVER START
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 EduVault server running on port ${PORT}`);
});
