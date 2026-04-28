import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const { seller_order_id } = await req.json();

        // 1. Fetch Seller Order & Shop Location
        const [sellerOrder] = await query(`
            SELECT so.*, s.shop_name, s.address as seller_address 
            FROM seller_orders so
            JOIN sellers s ON so.seller_id = s.id
            WHERE so.id = ?
        `, [seller_order_id]);

        if (!sellerOrder) {
            return NextResponse.json({ error: 'Seller Order not found' }, { status: 404 });
        }

        // 2. Find Available Partners
        const partners = await query(`
            SELECT * FROM delivery_partners 
            WHERE is_available = TRUE AND status = 'on_duty'
        `);

        if (partners.length === 0) {
            // Log as pending assignment
            const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
            await query(`
                INSERT INTO deliveries (seller_order_id, status, otp_code)
                VALUES (?, 'pending', ?)
            `, [seller_order_id, otpCode]);
            
            return NextResponse.json({ message: 'No active partners. Order set to pending assignment.' });
        }

        // 3. Simple nearest logic (If distance logic is needed, we'd use Haversine, but for now we pick first available)
        // In a real app, we'd compare current_lat/lng
        const bestPartner = partners[0];

        // 4. Create Assignment
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const [result] = await query(`
            INSERT INTO deliveries (seller_order_id, delivery_partner_id, status, otp_code)
            VALUES (?, ?, 'assigned', ?)
        `, [seller_order_id, bestPartner.id, otpCode]);

        const deliveryId = result.insertId;

        // 5. Log Tracking
        await query(`
            INSERT INTO order_tracking (order_id, status, description, delivery_id, updated_by_role)
            SELECT order_id, 'assigned', 'Delivery partner assigned', ?, 'system' FROM seller_orders WHERE id = ?
        `, [deliveryId, seller_order_id]);

        return NextResponse.json({ message: 'Delivery partner assigned successfully', partner: bestPartner.id });

    } catch (error) {
        console.error('AUTO_ASSIGN_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
