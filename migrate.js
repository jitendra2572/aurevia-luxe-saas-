import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';

async function migrate() {
  const dbConfig = {
    host: '127.0.0.1',
    user: 'root',
    password: '',
    multipleStatements: true
  };

  const connection = await mysql.createConnection(dbConfig);

  const files = [
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\aurevia_luxe_saas\\schema.sql',
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\aurevia_luxe_saas\\update_schema.sql',
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\delivery_schema.sql'
  ];

  for (const file of files) {
    console.log(`Processing file: ${file}`);
    try {
      let sql = fs.readFileSync(file, 'utf8');
      
      // Remove comments (single line and multi-line)
      sql = sql.replace(/--.*$/gm, '');
      sql = sql.replace(/\/\*[\s\S]*?\*\//g, '');
      
      // Split by semicolon, but be careful with stored procedures if any
      const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0);

      for (let statement of statements) {
        try {
          // If statement is USE, execute it to change connection database
          if (statement.toUpperCase().startsWith('USE ')) {
            const dbName = statement.split(' ')[1].replace(/;/g, '').trim();
            await connection.query(`USE ${dbName}`);
            console.log(`Switched to database: ${dbName}`);
          } else {
            await connection.query(statement);
            // console.log(`Executed: ${statement.substring(0, 50)}...`);
          }
        } catch (err) {
          // Ignore "Duplicate column name" or "Duplicate foreign key name" errors for ALTER TABLE
          if (err.code === 'ER_DUP_FIELDNAME' || err.code === 'ER_FK_DUP_NAME' || err.code === 'ER_DUP_KEY' || err.code === 'ER_TABLE_EXISTS_ERROR') {
             console.log(`Skipping (already exists): ${err.message}`);
          } else {
            console.error(`Error in statement: ${statement.substring(0, 100)}...`);
            console.error(err.message);
          }
        }
      }
      console.log(`Finished processing: ${file}\n`);
    } catch (err) {
      console.error(`Error reading or processing file ${file}:`, err);
    }
  }

  await connection.end();
  console.log('Migration completed.');
}

migrate();
