const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function createNewAdmin() {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'aurevia_luxe_v2'
  });

  const email = 'jitendrabaraiya16@gmail.com';
  const password = 'Jitendra@2572';
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    // Check if user already exists
    const [rows] = await connection.execute('SELECT id FROM users WHERE email = ?', [email]);
    
    if (rows.length > 0) {
      console.log(`ℹ️ User ${email} already exists. Updating to admin role and password...`);
      await connection.execute(
        'UPDATE users SET password = ?, role = "admin", name = "Jitendra Baraiya" WHERE email = ?',
        [hashedPassword, email]
      );
    } else {
      await connection.execute(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        ['Jitendra Baraiya', email, hashedPassword, 'admin']
      );
      console.log(`✅ Admin user ${email} created successfully!`);
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await connection.end();
  }
}

createNewAdmin();
