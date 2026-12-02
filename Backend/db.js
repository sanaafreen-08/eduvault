
const mysql = require("mysql2");

const isCloudDatabase =
  process.env.DB_HOST &&
  process.env.DB_HOST !== "localhost";

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "eduvault",
  port: Number(process.env.DB_PORT || 3306),
  timezone: "+05:30",

  ...(isCloudDatabase && {
    ssl: {
      minVersion: "TLSv1.2"
    }
  })
});

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err.message);
  } else {
    console.log("EduVault database connected successfully!");
  }
});

module.exports = db;
