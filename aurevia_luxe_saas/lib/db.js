import mysql from 'mysql2/promise';

const dbConfig = {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'aurevia_luxe_v2',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

let pool;

export const getDb = async () => {
    if (!pool) {
        pool = mysql.createPool(dbConfig);
    }
    return pool;
};

export const query = async (sql, params) => {
    const db = await getDb();
    try {
        const [rows] = await db.execute(sql, params);
        return rows;
    } catch (error) {
        console.error('Database Error:', error);
        throw error;
    }
};

export default { query, getDb };
