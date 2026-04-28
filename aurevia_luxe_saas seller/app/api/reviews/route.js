import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'seller') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        const sellerId = user.seller_id;

        const reviews = await query(`
            SELECT r.*, u.name as user_name, p.name as product_name, p.image_url
            FROM reviews r
            JOIN users u ON r.user_id = u.id
            JOIN products p ON r.product_id = p.id
            WHERE p.seller_id = ?
            ORDER BY r.created_at DESC
        `, [sellerId]);

        return NextResponse.json(reviews);
    } catch (error) {
        console.error('SELLER_REVIEWS_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
