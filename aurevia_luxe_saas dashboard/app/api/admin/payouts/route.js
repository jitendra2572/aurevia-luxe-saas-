import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const payouts = await query(`
            SELECT p.*, s.shop_name, s.bank_account_number, s.ifsc_code, s.bank_name
            FROM payouts p
            JOIN sellers s ON p.seller_id = s.id
            ORDER BY p.created_at DESC
        `);

        return NextResponse.json(payouts);
    } catch (error) {
        console.error('ADMIN_PAYOUTS_FETCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
