
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || "eduvault",
  port: Number(process.env.DB_PORT || 4000),
  timezone: "+05:30",

  // TiDB Cloud Starter requires TLS
  ssl: {
    minVersion: "TLSv1.2"
  }
});

db.connect((err) => {
  if (err) {
    console.error("MYSQL CONNECTION ERROR:", err.message);
  } else {
    console.log("✅ TiDB database connected successfully!");
  }
});

module.exports = db;
