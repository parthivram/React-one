const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL Connection (XAMPP)
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // default XAMPP user
  password: "",       // default XAMPP has empty password
  database: "temple_db"
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    console.error("⚠️  Please ensure XAMPP is running and the MySQL module is started.");
    console.error("⚠️  Database should be on port 3306 with user 'root' and no password.");
    return;
  }
  console.log("✅ Connected to MySQL database.");

  // Create tables if they don't exist
  createTables();
});

// Function to create database tables
function createTables() {
  // Create users table
  const createUsersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(20) NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Create issues table
  const createIssuesTable = `
    CREATE TABLE IF NOT EXISTS issues (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      priority VARCHAR(20) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      status VARCHAR(50) DEFAULT 'Under Review',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Create contact_messages table
  const createContactTable = `
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20),
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  // Execute table creation queries
  db.query(createUsersTable, (err) => {
    if (err) {
      console.error("Error creating users table:", err);
    } else {
      console.log("✅ Users table ready");
    }
  });

  db.query(createIssuesTable, (err) => {
    if (err) {
      console.error("Error creating issues table:", err);
    } else {
      console.log("✅ Issues table ready");
    }
  });

  db.query(createContactTable, (err) => {
    if (err) {
      console.error("Error creating contact_messages table:", err);
    } else {
      console.log("✅ Contact messages table ready");
    }
  });
}


// -----------------------------
// 1️⃣ User Registration (Sign Up)
// -----------------------------
app.post("/api/signup", (req, res) => {
  const { firstName, lastName, email, phone, password } = req.body;

  if (!firstName || !lastName || !email || !phone || !password) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql =
    "INSERT INTO users (first_name, last_name, email, phone, password) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [firstName, lastName, email, phone, password], (err, result) => {
    if (err) {
      console.error("Error inserting user:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "✅ User registered successfully!" });
  });
});


// -----------------------------
// 2️⃣ User Login
// -----------------------------
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password required" });
  }

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, results) => {
    if (err) {
      console.error("Error fetching user:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length > 0) {
      res.json({ message: "✅ Login successful!", user: results[0] });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  });
});


// -----------------------------
// 3️⃣ Report Issues / Suggestions
// -----------------------------
app.post("/api/issues", (req, res) => {
  const { fullName, email, category, priority, title, description } = req.body;

  if (!fullName || !email || !category || !priority || !title || !description) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql =
    "INSERT INTO issues (full_name, email, category, priority, title, description, status, created_at) VALUES (?, ?, ?, ?, ?, ?, 'Under Review', NOW())";
  db.query(
    sql,
    [fullName, email, category, priority, title, description],
    (err, result) => {
      if (err) {
        console.error("Error inserting issue:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "✅ Issue reported successfully!" });
    }
  );
});

// Fetch all issues
app.get("/api/issues", (req, res) => {
  const sql = "SELECT * FROM issues ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});


// -----------------------------
// 4️⃣ Contact Form
// -----------------------------
app.post("/api/contact", (req, res) => {
  const { fullName, email, phone, subject, message } = req.body;

  if (!fullName || !email || !subject || !message) {
    return res.status(400).json({ error: "Required fields are missing" });
  }

  const sql =
    "INSERT INTO contact_messages (full_name, email, phone, subject, message, created_at) VALUES (?, ?, ?, ?, ?, NOW())";
  db.query(
    sql,
    [fullName, email, phone || "", subject, message],
    (err, result) => {
      if (err) {
        console.error("Error inserting contact message:", err);
        return res.status(500).json({ error: "Database error" });
      }
      res.json({ message: "✅ Message submitted successfully!" });
    }
  );
});


// -----------------------------
// Start Server
// -----------------------------
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
