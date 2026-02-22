const mysql = require("mysql2");

// Create connection pool (FAST + Stable)
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root",
  database: "student_finance",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test connection once
db.getConnection((err, connection) => {
  if (err) {
    console.error("DB Connection Error:", err);
  } else {
    console.log("MySQL Connected ✅");
    connection.release();
  }
});

module.exports = db;