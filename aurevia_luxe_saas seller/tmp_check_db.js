import mysql from 'mysql2/promise';

async function checkTables() {
  const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'aurevia_luxe_v2',
  });

  try {
    const [rows] = await pool.execute('SHOW TABLES');
    console.log('Tables in aurevia_luxe:', JSON.stringify(rows));
  } catch (error) {
    console.error('Error checking tables:', error);
  } finally {
    await pool.end();
  }
}

checkTables();
