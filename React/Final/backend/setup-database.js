const mysql = require("mysql2");

// First connect without specifying database to create it
const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: ""
});

console.log("Creating database 'temple_db'...");

connection.connect((err) => {
  if (err) {
    console.error("❌ Connection failed:", err.message);
    console.log("\n🔧 Make sure XAMPP is running and MySQL service is started!");
    process.exit(1);
  }
  
  console.log("✅ Connected to MySQL server");
  
  // Create database
  connection.query("CREATE DATABASE IF NOT EXISTS temple_db", (err) => {
    if (err) {
      console.error("❌ Error creating database:", err.message);
      process.exit(1);
    }
    
    console.log("✅ Database 'temple_db' created successfully!");
    
    // Now connect to the new database
    const db = mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      database: "temple_db"
    });
    
    db.connect((err) => {
      if (err) {
        console.error("❌ Error connecting to temple_db:", err.message);
        process.exit(1);
      }
      
      console.log("✅ Connected to temple_db database");
      
      // Create tables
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

      // Execute table creation
      db.query(createUsersTable, (err) => {
        if (err) {
          console.error("❌ Error creating users table:", err.message);
        } else {
          console.log("✅ Users table created");
        }
      });

      db.query(createIssuesTable, (err) => {
        if (err) {
          console.error("❌ Error creating issues table:", err.message);
        } else {
          console.log("✅ Issues table created");
        }
      });

      db.query(createContactTable, (err) => {
        if (err) {
          console.error("❌ Error creating contact_messages table:", err.message);
        } else {
          console.log("✅ Contact messages table created");
        }
        
        // Insert test data
        const testUser = {
          first_name: "Admin",
          last_name: "User",
          email: "admin@temple.com",
          phone: "1234567890",
          password: "admin123"
        };
        
        const sql = "INSERT INTO users (first_name, last_name, email, phone, password) VALUES (?, ?, ?, ?, ?)";
        db.query(sql, [testUser.first_name, testUser.last_name, testUser.email, testUser.phone, testUser.password], (err, result) => {
          if (err) {
            console.log("ℹ️ Test user already exists or error:", err.message);
          } else {
            console.log("✅ Test user created with ID:", result.insertId);
          }
          
          db.end();
          connection.end();
          
          console.log("\n🎉 Setup completed successfully!");
          console.log("📊 You can now see the data in phpMyAdmin:");
          console.log("   1. Go to http://localhost/phpmyadmin");
          console.log("   2. Select 'temple_db' database");
          console.log("   3. Check the tables: users, issues, contact_messages");
          console.log("\n🚀 Now start your backend server:");
          console.log("   cd backend && npm start");
        });
      });
    });
  });
});
