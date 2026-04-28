const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function migrate_otp() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'aurevia_luxe'
    });

    try {
        console.log('Creating otps table...');
        await connection.execute(`
            CREATE TABLE IF NOT EXISTS otps (
                email VARCHAR(255) PRIMARY KEY,
                otp VARCHAR(6) NOT NULL,
                expiry DATETIME NOT NULL
            )
        `);
        console.log('OTPs table created successfully.');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await connection.end();
    }
}

migrate_otp();
