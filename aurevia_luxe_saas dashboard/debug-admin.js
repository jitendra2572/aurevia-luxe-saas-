const mysql = require('mysql2/promise');

async function checkAdmin() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'aurevia_luxe_v2'
  });

  try {
    const [rows] = await connection.execute('SELECT id, name, email, role, password FROM users WHERE email = ?', ['admin@aurevia.luxe']);
    if (rows.length > 0) {
      console.log('✅ Admin user found:');
      console.log(JSON.stringify(rows[0], null, 2));
    } else {
      console.log('❌ Admin user NOT found in database.');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await connection.end();
  }
}

checkAdmin();
