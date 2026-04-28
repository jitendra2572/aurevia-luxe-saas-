import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

/**
 * POST /api/returns
 * Create a new return request for a specific order item.
 */
export async function POST(req) {
    try {
        const authUser = getAuthUser(req);
        if (!authUser) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { order_item_id, reason_type, reason_description, evidence_images } = await req.json();

        // 1. VERIFY ORDER ELIGIBILITY
        const [item] = await query(`
            SELECT oi.*, o.order_status, o.created_at as order_date
            FROM order_items oi
            JOIN orders o ON oi.order_id = o.id
            WHERE oi.id = ? AND o.user_id = ?
        `, [order_item_id, authUser.id]);

        if (!item) return NextResponse.json({ error: 'Item not found' }, { status: 404 });
        
        if (item.order_status !== 'delivered') {
            return NextResponse.json({ error: 'Only delivered items can be returned' }, { status: 400 });
        }

        // 2. CHECK FRAUD HISTORY
        const [fraudHistory] = await query(
            "SELECT COUNT(*) as count FROM returns r JOIN order_items oi ON r.order_item_id = oi.id JOIN orders o ON oi.order_id = o.id WHERE o.user_id = ? AND r.status = 'approved'",
            [authUser.id]
        );
        const riskLevel = fraudHistory[0].count > 3 ? 50 : 0; // High return history = higher risk

        // 3. INSERT RETURN REQUEST
        const result = await query(`
            INSERT INTO returns (order_item_id, reason_type, reason_description, evidence_images, fraud_risk_level, status)
            VALUES (?, ?, ?, ?, ?, 'requested')
        `, [order_item_id, reason_type, reason_description, JSON.stringify(evidence_images), riskLevel]);

        // 4. UPDATE ITEM STATUS
        await query('UPDATE order_items SET item_status = ? WHERE id = ?', ['refund_requested', order_item_id]);

        return NextResponse.json({ 
            message: 'Return request submitted successfully. Our team will review it within 24-48 hours.',
            return_id: result.insertId 
        }, { status: 201 });

    } catch (error) {
        console.error('Return Request Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
