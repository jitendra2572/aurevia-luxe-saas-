import mysql from 'mysql2/promise';

let pool;

export async function getDb() {
  if (!pool) {
    const dbConfig = {
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || '',
      database: process.env.DB_NAME || 'aurevia_luxe_v2',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    };
    pool = mysql.createPool(dbConfig);
  }
  return pool;
}

export async function query(sql, params) {
  const db = await getDb();
  const [results] = await db.execute(sql, params);
  return results;
}
