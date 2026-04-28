import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function PATCH(req, { params }) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = params;
        const { status } = await req.json();

        const [payout] = await query('SELECT * FROM payouts WHERE id = ?', [id]);
        if (!payout) return NextResponse.json({ error: 'Payout not found' }, { status: 404 });

        if (status === 'paid') {
           // Update balance withdrawn amount
           await query(
             'UPDATE seller_earnings_balance SET total_withdrawn = total_withdrawn + ? WHERE seller_id = ?',
             [payout.amount, payout.seller_id]
           );
        } else if (status === 'rejected') {
           // Refund to current balance
           await query(
             'UPDATE seller_earnings_balance SET current_balance = current_balance + ? WHERE seller_id = ?',
             [payout.amount, payout.seller_id]
           );
        }

        await query('UPDATE payouts SET status = ? WHERE id = ?', [status, id]);

        return NextResponse.json({ message: 'Payout status updated' });
    } catch (error) {
        console.error('ADMIN_PAYOUT_PATCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
