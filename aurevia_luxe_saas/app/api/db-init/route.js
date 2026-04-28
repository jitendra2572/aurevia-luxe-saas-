import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import fs from 'fs';
import path from 'path';
import mysql from 'mysql2/promise';

export async function GET() {
    try {
        const schemaPath = path.join(process.cwd(), 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');
        
        const config = {
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASS || '',
        };

        const db = await mysql.createConnection(config);
        const dbName = process.env.DB_NAME || 'aurevia_luxe';
        await db.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
        await db.query(`USE ${dbName}`);

        // 1. SPLIT SCHEMA BY SEMICOLON (simple)
        const statements = schema
            .replace(/\r/g, '')
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 5 && !s.startsWith('--'));

        // 2. DETECT MISSING COLUMNS AND ADD THEM
        const migrations = [
            { table: 'products', column: 'is_active', definition: 'BOOLEAN DEFAULT TRUE' },
            { table: 'products', column: 'slug', definition: 'VARCHAR(100) UNIQUE AFTER name' },
            { table: 'products', column: 'discount_price', definition: 'DECIMAL(10, 2) AFTER price' },
            { table: 'users', column: 'avatar_url', definition: 'VARCHAR(255)' },
            { table: 'users', column: 'reset_token', definition: 'VARCHAR(100)' },
            { table: 'users', column: 'reset_token_expiry', definition: 'TIMESTAMP NULL' },
            { table: 'users', column: 'is_active', definition: 'BOOLEAN DEFAULT TRUE' },
        ];

        for (const m of migrations) {
            try {
                // Check if column exists
                const [cols] = await db.query(`SHOW COLUMNS FROM ${m.table} LIKE ?`, [m.column]);
                if (cols.length === 0) {
                    console.log(`Adding missing column ${m.column} to ${m.table}...`);
                    await db.query(`ALTER TABLE ${m.table} ADD COLUMN ${m.column} ${m.definition}`);
                }
            } catch (err) {
                console.warn(`Could not update ${m.table}.${m.column}:`, err.message);
            }
        }

        // 3. EXECUTE NORMAL STATEMENTS (CREATE TABLE IF NOT EXISTS etc)
        for (const statement of statements) {
            try {
                await db.query(statement);
            } catch (err) {
                // Ignore "Table already exists" errors
                if (!err.message.includes('already exists')) {
                    console.warn('Statement failed:', statement.substring(0, 50), err.message);
                }
            }
        }

        await db.end();

        return NextResponse.json({ 
            status: 'Success', 
            message: `Aurevia Luxe database (${dbName}) has been updated and missing columns have been patched.`,
            tip: 'The products and users tables are now synchronized with the latest schema.'
        });

    } catch (error) {
        console.error('Migration Error:', error);
        return NextResponse.json({ 
            status: 'Error', 
            message: 'Database synchronization failed.',
            error: error.message 
        }, { status: 500 });
    }
}
