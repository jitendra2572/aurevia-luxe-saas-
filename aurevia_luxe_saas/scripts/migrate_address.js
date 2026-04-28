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
        console.log('Adding address to users table...');
        
        const [columns] = await connection.execute('SHOW COLUMNS FROM users');
        const columnNames = columns.map(c => c.Field);

        if (!columnNames.includes('address')) {
            await connection.execute('ALTER TABLE users ADD COLUMN address TEXT NULL');
            console.log('Added address column');
        }

        if (!columnNames.includes('phone')) {
            await connection.execute('ALTER TABLE users ADD COLUMN phone VARCHAR(20) NULL');
            console.log('Added phone column');
        }

        console.log('Migration completed successfully.');
    } catch (error) {
        console.error('Migration failed:', error);
    } finally {
        await connection.end();
    }
}

migrate();
