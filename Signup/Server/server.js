const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcrypt");

const app = express();
app.use(express.json());
app.use(cors());

// set up db

const db = mysql.createConnection({
  host: "localhost",
  user: "pauld",
  password: "Angelawhite@#$1",
  database: "remotconnectiondb",
});

db.connect((err) => {
  if (err) throw err;
  console.log("connected to database");
});

app.post("/api/signup", async (req, res) => {
  const { username, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `INSERT INTO users(username,email,password_hash) VALUES(?,?,?)`;
    db.query(query, [username, email, hashedPassword], (err, result) => {
      if (err) {
        console.error("Database error:", err); // 👈 log real error
        return res.status(500).send("Error storing user data");
      }
      res.status(200).send("User data stored successfully");
    });
  } catch (err) {
    console.error("Server error:", err); // 👈 log hashing or parsing errors
    res.status(500).send("Server error");
  }
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
