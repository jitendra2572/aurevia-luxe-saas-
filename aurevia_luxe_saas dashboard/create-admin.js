const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

// Manually parse .env.local because dotenv might not be installed
function loadEnv() {
  const envPath = path.join(__dirname, '.env.local');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    envContent.split('\n').forEach(line => {
      const parts = line.split('=');
      if (parts.length === 2) {
        process.env[parts[0].trim()] = parts[1].trim();
      }
    });
  }
}

async function createAdmin() {
  loadEnv();

  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'aurevia_luxe'
  });

  const email = 'admin@aurevia.luxe';
  const password = 'admin123';
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    // First, ensure the users table exists (if script is run before DB migration)
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('user', 'admin') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Check if admin already exists
    const [rows] = await connection.execute('SELECT id FROM users WHERE email = ?', [email]);
    
    if (rows.length > 0) {
      console.log('ℹ️ Admin user already exists. Updating password to "admin123"...');
      await connection.execute(
        'UPDATE users SET password = ? WHERE email = ?',
        [hashedPassword, email]
      );
    } else {
      await connection.execute(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Admin', email, hashedPassword, 'admin']
      );
      console.log('✅ Admin user created successfully!');
    }
    
    console.log('-----------------------------------');
    console.log('Login Details:');
    console.log('URL: http://localhost:3001/login');
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('-----------------------------------');
    
  } catch (error) {
    console.error('❌ Error creating admin:', error);
  } finally {
    await connection.end();
  }
}

createAdmin();
