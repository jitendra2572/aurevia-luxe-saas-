import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        // Try to query the users table
        const result = await query('SELECT COUNT(*) as count FROM users');
        return NextResponse.json({ 
            status: 'Operational', 
            database: 'Connected', 
            user_count: result[0].count,
            message: 'All systems legendary.' 
        });
    } catch (error) {
        return NextResponse.json({ 
            status: 'Faulty', 
            database: 'Disconnected or Misconfigured',
            error: error.message,
            tip: 'Ensure MySQL is running in XAMPP and you have imported schema.sql into a database named "aurevia_luxe".'
        }, { status: 500 });
    }
}
