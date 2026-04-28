import mysql from 'mysql2/promise';

async function describeTable() {
  const pool = mysql.createPool({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'aurevia_luxe',
  });

  try {
    const [rows] = await pool.execute('DESCRIBE users');
    console.log('Structure of users:', JSON.stringify(rows, null, 2));
  } catch (error) {
    console.error('Error describing table:', error);
  } finally {
    await pool.end();
  }
}

describeTable();
