const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function fix() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'aurevia_luxe_v2',
  });

  try {
    console.log('Creating site_settings table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id INT PRIMARY KEY AUTO_INCREMENT,
        site_name VARCHAR(255),
        contact_email VARCHAR(255),
        contact_phone VARCHAR(50),
        address TEXT,
        currency VARCHAR(10) DEFAULT 'USD',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ Table created.');

    const [rows] = await pool.query('SELECT id FROM site_settings LIMIT 1');
    if (rows.length === 0) {
      console.log('Inserting default settings...');
      await pool.query(`
        INSERT INTO site_settings (site_name, contact_email, contact_phone, address, currency)
        VALUES (?, ?, ?, ?, ?)
      `, ['Aurevia Luxe', 'support@aurevia.luxe', '+91 9999999999', '123 Luxury Street, India', 'INR']);
      console.log('✅ Default settings inserted.');
    } else {
      console.log('Settings already exist.');
    }

  } catch (err) {
    console.error('Error:', err);
  } finally {
    await pool.end();
  }
}

fix();
