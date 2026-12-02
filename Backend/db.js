
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "eduvault",
  port: Number(process.env.DB_PORT || 3306),
  timezone: "+05:30",
  ...(process.env.DB_SSL_CA
    ? {
        ssl: {
          ca: process.env.DB_SSL_CA.replace(/\\n/g, "\n"),
          rejectUnauthorized: true
        }
      }
    : {})
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err.message);
  } else {
    console.log("EduVault database connected successfully!");
  }
});

module.exports = db;
