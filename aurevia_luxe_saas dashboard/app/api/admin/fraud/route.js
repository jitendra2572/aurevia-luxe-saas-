import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser as getAuth } from '@/lib/auth';

/**
 * GET /api/admin/fraud
 * List all fraud logs with user details and risk scores
 */
export async function GET(req) {
    try {
        const auth = getAuth(req);
        if (!auth || auth.role !== 'admin') {
            return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
        }

        const logs = await query(`
            SELECT fl.*, u.full_name, u.email, u.phone, u.status as user_status
            FROM fraud_logs fl
            LEFT JOIN users u ON fl.user_id = u.id
            ORDER BY fl.created_at DESC
            LIMIT 100
        `);

        return NextResponse.json({ logs });
    } catch (error) {
        console.error('Fetch Fraud Logs Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
