import mysql from 'mysql2/promise';
import fs from 'fs';

function splitSql(sql) {
  const result = [];
  let current = '';
  let inParens = 0;
  for (let i = 0; i < sql.length; i++) {
    const char = sql[i];
    if (char === '(') inParens++;
    if (char === ')') inParens--;
    if (char === ',' && inParens === 0) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  if (current.trim().length > 0) result.push(current.trim());
  return result;
}

async function migrate() {
  const dbConfig = {
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'aurevia_luxe'
  };

  const connection = await mysql.createConnection(dbConfig);

  const sqlFiles = [
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\aurevia_luxe_saas\\schema.sql',
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\aurevia_luxe_saas\\update_schema.sql',
    'c:\\Users\\Code Craft\\Documents\\jitendra\\aurevia_luxe_saas app\\delivery_schema.sql'
  ];

  for (const file of sqlFiles) {
    console.log(`Analyzing file: ${file}`);
    let content = fs.readFileSync(file, 'utf8');
    
    // Remove comments
    content = content.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');

    // Parse CREATE TABLE statements
    const createTables = content.match(/CREATE TABLE IF NOT EXISTS [\s\S]*?\([\s\S]*?\);/g);
    if (createTables) {
      for (const createSql of createTables) {
        const tableNameMatch = createSql.match(/CREATE TABLE IF NOT EXISTS (\w+)/);
        if (!tableNameMatch) continue;
        const tableName = tableNameMatch[1];
        
        console.log(`Ensuring table schema for: ${tableName}`);
        
        // Extract column definitions inside ()
        const firstParen = createSql.indexOf('(');
        const lastParen = createSql.lastIndexOf(')');
        const innerContent = createSql.substring(firstParen + 1, lastParen);
        
        const columnLines = splitSql(innerContent);
        
        // Get existing columns
        const [existingCols] = await connection.execute(`SHOW COLUMNS FROM ${tableName}`);
        const existingColNames = existingCols.map(c => c.Field.toLowerCase());
        
        for (const line of columnLines) {
          const parts = line.split(/\s+/);
          const colName = parts[0].replace(/`/g, '');
          
          const upperLine = line.toUpperCase();
          if (!colName || upperLine.startsWith('PRIMARY KEY') || upperLine.startsWith('FOREIGN KEY') || upperLine.startsWith('UNIQUE') || upperLine.startsWith('INDEX') || upperLine.startsWith('CONSTRAINT') || upperLine.startsWith('CHECK')) continue;
          
          if (!existingColNames.includes(colName.toLowerCase())) {
            console.log(`Adding column ${colName} to ${tableName}`);
            try {
              await connection.query(`ALTER TABLE ${tableName} ADD COLUMN ${line}`);
            } catch (err) {
              console.error(`Error adding column ${colName}: ${err.message}`);
            }
          }
        }
      }
    }

    // Now run all non-CREATE statements (ALTER, INSERT, etc.)
    const statements = content.split(';').map(s => s.trim()).filter(s => s.length > 0 && !s.toUpperCase().startsWith('CREATE TABLE'));
    for (let statement of statements) {
        try {
            if (statement.toUpperCase().startsWith('USE ')) continue;
            await connection.query(statement);
        } catch (err) {
            const code = err.code;
            if (code === 'ER_DUP_FIELDNAME' || code === 'ER_FK_DUP_NAME' || code === 'ER_DUP_KEY' || code === 'ER_TABLE_EXISTS_ERROR' || code === 'ER_DUP_ENTRY') {
                // Ignore duplicates
            } else {
                console.error(`Error executing: ${statement.substring(0, 100)}...`);
                console.error(err.message);
            }
        }
    }
  }

  await connection.end();
  console.log('Robust Migration completed.');
}

migrate();
