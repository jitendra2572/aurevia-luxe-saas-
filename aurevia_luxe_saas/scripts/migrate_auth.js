const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
        database: process.env.DB_NAME || 'aurevia_luxe'
    });

    try {
        console.log('Adding reset_token and reset_token_expiry to users table...');
        
        // Check if columns already exist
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

        console.log('Migration completed successfully.');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await connection.end();
    }
}

migrate();
