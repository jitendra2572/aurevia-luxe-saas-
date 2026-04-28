const mysql = require('mysql2/promise');

// Unified Schema for Aurevia Luxe SaaS Ecosystem (v2)
const DB_NAME = 'aurevia_luxe_v2';

async function repair() {
  const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: DB_NAME,
    multipleStatements: true,
  });

  try {
    console.log('Starting Full Database Repair for [' + DB_NAME + ']...');

    // 1. Sync users role
    try {
      await pool.query("ALTER TABLE users MODIFY COLUMN role ENUM('user', 'admin', 'seller', 'delivery') DEFAULT 'user'");
      console.log('✅ Users table roles synced.');
    } catch (e) {
      console.log('⚠️ Users table modification skipped.');
    }

    // 2. Repair products columns
    const [prodCols] = await pool.query('SHOW COLUMNS FROM products');
    const prodFields = prodCols.map(c => c.Field);
    if (!prodFields.includes('image_url')) await pool.query('ALTER TABLE products ADD COLUMN image_url VARCHAR(2083)');
    if (!prodFields.includes('stock')) await pool.query('ALTER TABLE products ADD COLUMN stock INT DEFAULT 0');
    if (!prodFields.includes('is_featured')) await pool.query('ALTER TABLE products ADD COLUMN is_featured TINYINT(1) DEFAULT 0');
    if (!prodFields.includes('material')) await pool.query('ALTER TABLE products ADD COLUMN material VARCHAR(100)');
    if (!prodFields.includes('gender')) await pool.query("ALTER TABLE products ADD COLUMN gender ENUM('men', 'women', 'kids', 'unisex') DEFAULT 'unisex'");
    
    await pool.query('UPDATE products SET image_url = main_image WHERE (image_url IS NULL OR image_url = "") AND (main_image IS NOT NULL AND main_image != "")');
    console.log('✅ Products table columns synced.');

    // 3. Repair order_items
    const [oiCols] = await pool.query('SHOW COLUMNS FROM order_items');
    const oiFields = oiCols.map(c => c.Field);
    if (!oiFields.includes('created_at')) await pool.query('ALTER TABLE order_items ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP');
    if (!oiFields.includes('updated_at')) await pool.query('ALTER TABLE order_items ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');
    if (!oiFields.includes('price')) await pool.query('ALTER TABLE order_items ADD COLUMN price DECIMAL(10, 2)');
    console.log('✅ order_items columns synced.');

    // 4. Create missing tables
    const tables = [
      "CREATE TABLE IF NOT EXISTS sellers (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT UNIQUE NOT NULL, store_name VARCHAR(255) NOT NULL, slug VARCHAR(255) UNIQUE NOT NULL, description TEXT, store_logo VARCHAR(2083), banner_url VARCHAR(2083), tax_id VARCHAR(50), bank_account_number VARCHAR(50), ifsc_code VARCHAR(20), bank_name VARCHAR(100), account_holder_name VARCHAR(255), status ENUM('pending', 'verified', 'suspended', 'rejected') DEFAULT 'pending', commission_rate DECIMAL(5, 2) DEFAULT 10.00, wallet_balance DECIMAL(15, 2) DEFAULT 0.00, rating DECIMAL(3,2) DEFAULT 5.00, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)",
      "CREATE TABLE IF NOT EXISTS categories (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL, slug VARCHAR(255) UNIQUE NOT NULL, parent_id INT DEFAULT NULL, description TEXT, image_url VARCHAR(2083), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)",
      "CREATE TABLE IF NOT EXISTS product_images (id INT AUTO_INCREMENT PRIMARY KEY, product_id INT, image_url VARCHAR(2083) NOT NULL, is_main BOOLEAN DEFAULT FALSE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)",
      "CREATE TABLE IF NOT EXISTS hero_slides (id INT AUTO_INCREMENT PRIMARY KEY, image_url VARCHAR(2083) NOT NULL, title VARCHAR(255), subtitle TEXT, button_text VARCHAR(50), button_link VARCHAR(255), is_active BOOLEAN DEFAULT TRUE, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)",
      "CREATE TABLE IF NOT EXISTS site_settings (id INT AUTO_INCREMENT PRIMARY KEY, site_name VARCHAR(255) DEFAULT 'Aurevia Luxe', site_logo VARCHAR(2083), site_favicon VARCHAR(2083), contact_email VARCHAR(255), updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)"
    ];
    for (const sql of tables) await pool.query(sql);
    console.log('✅ Ecosystem tables verified.');

    // 5. Seed categories
    const [cats] = await pool.query('SELECT id FROM categories LIMIT 1');
    if (cats.length === 0) {
      await pool.query("INSERT IGNORE INTO categories (id, name, slug) VALUES (1, 'Jewelry', 'jewelry'), (2, 'Couture', 'couture')");
      console.log('✅ Categories seeded.');
    }

    console.log('🎉 Project Database Repaired & Synchronized Successfully!');

  } catch (err) {
    console.error('❌ Repair Failed:', err.message);
  } finally {
    await pool.end();
  }
}

repair();
