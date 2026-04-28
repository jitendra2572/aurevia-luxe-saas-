const mysql = require('mysql2/promise');

async function updateTable() {
    const connection = await mysql.createConnection({
        host: '127.0.0.1',
        user: 'root',
        password: '',
        database: 'aurevia_luxe_v2'
    });

    try {
        console.log('Updating sellers table...');
        await connection.execute(`
            ALTER TABLE sellers 
            ADD COLUMN IF NOT EXISTS aadhar_card_url TEXT NULL, 
            ADD COLUMN IF NOT EXISTS pan_card_url TEXT NULL, 
            ADD COLUMN IF NOT EXISTS bank_passbook_url TEXT NULL, 
            ADD COLUMN IF NOT EXISTS gst_certificate_url TEXT NULL;
        `);
        console.log('✅ Sellers table updated successfully!');
    } catch (error) {
        console.error('❌ Error updating sellers table:', error.message);
    } finally {
        await connection.end();
    }
}

updateTable();
