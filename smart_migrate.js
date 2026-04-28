import mysql from 'mysql2/promise';
import fs from 'fs';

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
    
    // Simple parser for CREATE TABLE statements
    const createTables = content.match(/CREATE TABLE IF NOT EXISTS [\s\S]*?\([\s\S]*?\);/g);
    if (createTables) {
      for (const createSql of createTables) {
        const tableNameMatch = createSql.match(/CREATE TABLE IF NOT EXISTS (\w+)/);
        if (!tableNameMatch) continue;
        const tableName = tableNameMatch[1];
        
        console.log(`Ensuring table schema for: ${tableName}`);
        
        // Extract column definitions inside ()
        const innerContent = createSql.match(/\(([\s\S]*)\);/)[1];
        const lines = innerContent.split(',').map(l => l.trim()).filter(l => l.length > 0 && !l.toUpperCase().startsWith('PRIMARY KEY') && !l.toUpperCase().startsWith('FOREIGN KEY') && !l.toUpperCase().startsWith('UNIQUE') && !l.toUpperCase().startsWith('INDEX') && !l.toUpperCase().startsWith('CONSTRAINT') && !l.toUpperCase().startsWith('CHECK'));
        
        // Get existing columns
        const [existingCols] = await connection.execute(`SHOW COLUMNS FROM ${tableName}`);
        const existingColNames = existingCols.map(c => c.Field.toLowerCase());
        
        for (const line of lines) {
          const parts = line.split(/\s+/);
          const colName = parts[0].replace(/`/g, '');
          if (!colName || colName.toUpperCase() === 'FOREIGN' || colName.toUpperCase() === 'PRIMARY' || colName.toUpperCase() === 'UNIQUE' || colName.toUpperCase() === 'CHECK') continue;
          
          if (!existingColNames.includes(colName.toLowerCase())) {
            console.log(`Adding column ${colName} to ${tableName}`);
            // Attempt to build valid ALTER TABLE syntax by extracting the column definition from line
            // This is a simple approximation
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
    let sql = content.replace(/--.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const statements = sql.split(';').map(s => s.trim()).filter(s => s.length > 0 && !s.toUpperCase().startsWith('CREATE TABLE'));
    for (let statement of statements) {
        try {
            if (statement.toUpperCase().startsWith('USE ')) continue;
            await connection.query(statement);
        } catch (err) {
            if (err.code === 'ER_DUP_FIELDNAME' || err.code === 'ER_FK_DUP_NAME' || err.code === 'ER_DUP_KEY' || err.code === 'ER_TABLE_EXISTS_ERROR' || err.code === 'ER_DUP_ENTRY') {
                // Ignore duplicates
            } else {
                console.error(`Error executing: ${statement.substring(0, 100)}...`);
                console.error(err.message);
            }
        }
    }
  }

  await connection.end();
  console.log('Advanced Migration completed.');
}

migrate();
