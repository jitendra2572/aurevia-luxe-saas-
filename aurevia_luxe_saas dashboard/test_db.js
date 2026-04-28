const { getDb } = require('./lib/db');

async function test() {
  try {
    const db = await getDb();
    console.log('Connected to DB');
    
    const [tables] = await db.query('SHOW TABLES');
    console.log('Tables in DB:', tables.map(t => Object.values(t)[0]));
    
    // Check for specific tables
    const required = ['fraud_logs', 'blacklist', 'users', 'sellers'];
    const existing = tables.map(t => Object.values(t)[0]);
    
    required.forEach(table => {
      if (existing.includes(table)) {
        console.log(`✅ Table '${table}' exists.`);
      } else {
        console.log(`❌ Table '${table}' MISSING!`);
      }
    });

  } catch (err) {
    console.error('Connection failed:', err.message);
  } finally {
    process.exit();
  }
}

test();
