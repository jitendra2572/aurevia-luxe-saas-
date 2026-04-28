const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

async function initDb() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        multipleStatements: true
    });

    try {
        console.log('Initializing database...');
        const schema = fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf8');
        await connection.query(schema);
        console.log('Database and tables created successfully.');
        
        // Now run the migration for reset token
        await connection.query('USE aurevia_luxe;');
        const [columns] = await connection.execute('SHOW COLUMNS FROM users');
        const columnNames = columns.map(c => c.Field);

        if (!columnNames.includes('reset_token')) {
            await connection.execute('ALTER TABLE users ADD COLUMN reset_token VARCHAR(255) NULL');
            console.log('Added reset_token column');
        }

        if (!columnNames.includes('reset_token_expiry')) {
            await connection.execute('ALTER TABLE users ADD COLUMN reset_token_expiry DATETIME NULL');
            console.log('Added reset_token_expiry column');
        }
        
    } catch (error) {
        console.error('Database initialization failed:', error);
    } finally {
        await connection.end();
    }
}

initDb();
