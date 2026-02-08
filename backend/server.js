const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // XAMPP default is empty
  database: 'my_react_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is running' });
});

// Sign Up
app.post('/api/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const connection = await pool.getConnection();
    
    // Check if email already exists
    const [existingUser] = await connection.query(
      'SELECT * FROM signups WHERE email = ?',
      [email]
    );

    if (existingUser.length > 0) {
      connection.release();
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert into signups table
    await connection.query(
      'INSERT INTO signups (email, password, is_verified) VALUES (?, ?, ?)',
      [email, hashedPassword, false]
    );

    connection.release();
    res.json({ success: true, message: 'Signup successful! Check your email for verification.' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Sign In
app.post('/api/signin', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const connection = await pool.getConnection();
    
    // Query users table for verified users
    const [rows] = await connection.query(
      'SELECT * FROM users WHERE email = ? AND is_verified = TRUE',
      [email]
    );

    connection.release();

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or not verified' });
    }

    const user = rows[0];

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    res.json({ 
      success: true, 
      message: 'Login successful',
      user: { 
        id: user.id, 
        email: user.email 
      } 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all users (for testing only - remove in production)
app.get('/api/users', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT id, email FROM users');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
