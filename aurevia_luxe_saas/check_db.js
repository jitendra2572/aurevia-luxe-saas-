const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function checkDb() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || '',
            database: process.env.DB_NAME || 'aurevia_luxe_v2',
        });
        const [rows] = await connection.execute('SHOW TABLES');
        console.log('Tables:', rows);
        await connection.end();
    } catch (e) {
        console.error('DB Error:', e.message);
    }
}
checkDb();
