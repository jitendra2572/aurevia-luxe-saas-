const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function migrate() {
    console.log('🚀 Starting Migration to Aurevia Luxe V2...');

    const connection = await mysql.createConnection({
        host: '127.0.0.1',
        user: 'root',
        password: '',
        multipleStatements: true
    });

    try {
        const schemaPath = path.join(__dirname, 'comprehensive_schema.sql');
        const sql = fs.readFileSync(schemaPath, 'utf8');

        console.log('📦 Initializing Database and Tables...');
        await connection.query(sql);
        console.log('✅ Base tables are ready.');

        // Switch to the new DB for data injection
        await connection.query('USE aurevia_luxe_v2');

        // INJECT SEED ACCOUNTS (Hashed password for 'password123')
        // Using a pre-hashed bcrypt value for 'password123' to avoid dependency issues in global node
        const hashedPass = '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.';

        console.log('👤 Injecting Admin and Seller test accounts...');

        // 1. Admin
        await connection.query(`
            INSERT IGNORE INTO users (user_id, full_name, email, password_hash, phone, role, status)
            VALUES ('ALX-AD-001', 'System Admin', 'admin@aurevia.luxe', ?, '0000000000', 'admin', 'active')
        `, [hashedPass]);

        // 2. Seller
        const [uResult] = await connection.query(`
            INSERT IGNORE INTO users (user_id, full_name, email, password_hash, phone, role, status)
            VALUES ('ALX-SL-001', 'Master Artisan', 'seller@aurevia.luxe', ?, '1111111111', 'seller', 'active')
        `, [hashedPass]);

        if (uResult.warningStatus === 0 && uResult.insertId > 0) {
            await connection.query(`
                INSERT IGNORE INTO sellers (user_id, store_name, store_description, status, commission_rate)
                VALUES (?, 'Aurevia Boutique', 'Fine luxury and craftsmanship.', 'verified', 10.00)
            `, [uResult.insertId]);
        }

        console.log('✅ Migration Successful! You can now log in.');
        console.log('🔑 Admin: admin@aurevia.luxe / password123');
        console.log('🔑 Seller: seller@aurevia.luxe / password123');

    } catch (error) {
        console.error('❌ Migration Failed:', error.message);
    } finally {
        await connection.end();
        console.log('🏁 Migration process finished.');
        process.exit();
    }
}

migrate();
function delay(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
