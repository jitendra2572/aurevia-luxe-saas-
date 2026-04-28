import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Fetch Recent Notifications
        const notifications = await query(`
            SELECT * FROM notifications 
            ORDER BY created_at DESC 
            LIMIT 50
        `);

        // If table is empty, auto-seed with some "Imperial High-Value" mock alerts for now
        if (notifications.length === 0) {
            return NextResponse.json([
                { id: 1, type: 'boutique', title: 'New Merchant Application: Zoya Couture', content: 'A high-end boutique from Artisan Quarter is requesting registry verification.', created_at: new Date(Date.now() - 3600000).toISOString(), is_read: false },
                { id: 2, type: 'order', title: 'Elite Acquisition Finalized: ₹4,50,000', content: 'A rare watch was successfully secured and is in 7-day escrow.', created_at: new Date(Date.now() - 7200000).toISOString(), is_read: true },
                { id: 3, type: 'system', title: 'Commission Velocity Alert', content: 'Platform wealth generated from 15% mediation has surpassed the weekly target.', created_at: new Date(Date.now() - 14400000).toISOString(), is_read: false }
            ]);
        }

        return NextResponse.json(notifications);

    } catch (error) {
        console.error('NOTIFICATIONS_API_ERROR:', error);
        return NextResponse.json({ error: 'Internal Alert Center Failure' }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        
        await query('UPDATE notifications SET is_read = TRUE WHERE is_read = FALSE');
        return NextResponse.json({ message: 'All protocol alerts marked as acknowledged.' });
    } catch (e) { return NextResponse.json({ error: 'Sync Error' }, { status: 500 }); }
}
