import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const partnerId = user.partner_id;
        
        // Fetch deliveries for this partner or all if admin
        let deliveries;
        if (user.role === 'admin') {
            deliveries = await query(`
                SELECT d.*, so.total_amount, so.status as order_status, u.name as customer_name, s.shop_name as seller_shop, s.address as seller_address
                FROM deliveries d
                JOIN seller_orders so ON d.seller_order_id = so.id
                JOIN orders o ON so.order_id = o.id
                JOIN users u ON o.user_id = u.id
                JOIN sellers s ON so.seller_id = s.id
                ORDER BY d.created_at DESC
            `);
        } else {
            deliveries = await query(`
                SELECT d.*, so.total_amount, so.status as order_status, u.name as customer_name, s.shop_name as seller_shop, s.address as seller_address
                FROM deliveries d
                JOIN seller_orders so ON d.seller_order_id = so.id
                JOIN orders o ON so.order_id = o.id
                JOIN users u ON o.user_id = u.id
                JOIN sellers s ON so.seller_id = s.id
                WHERE d.delivery_partner_id = ?
                ORDER BY d.created_at DESC
            `, [partnerId]);
        }

        return NextResponse.json(deliveries);
    } catch (error) {
        console.error('FETCH_DELIVERIES_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        const user = getAuthUser(req);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id, status, otp_code, failure_reason } = await req.json();
        
        // Fetch current delivery
        const [delivery] = await query('SELECT * FROM deliveries WHERE id = ?', [id]);
        if (!delivery) {
            return NextResponse.json({ error: 'Delivery not found' }, { status: 404 });
        }

        // Status flow validation (basic)
        // assigned -> picked -> in_transit -> out_for_delivery -> delivered
        
        if (status === 'delivered') {
            if (delivery.otp_code !== otp_code) {
                return NextResponse.json({ error: 'Invalid OTP' }, { status: 400 });
            }
        }

        await query('UPDATE deliveries SET status = ?, failure_reason = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, failure_reason || null, id]);

        // Update seller order status as well
        let newOrderStatus = status;
        if (status === 'picked') newOrderStatus = 'processing';
        if (status === 'delivered') newOrderStatus = 'delivered';
        if (status === 'failed') newOrderStatus = 'cancelled';
        
        await query('UPDATE seller_orders SET status = ? WHERE id = ?', [newOrderStatus, delivery.seller_order_id]);

        // Log in order_tracking
        await query(`
            INSERT INTO order_tracking (order_id, status, description, delivery_id, updated_by_role)
            SELECT order_id, ?, ?, ?, ? FROM seller_orders WHERE id = ?
        `, [status, `Delivery status updated to ${status}`, id, user.role, delivery.seller_order_id]);

        return NextResponse.json({ message: 'Status updated' });
    } catch (error) {
        console.error('UPDATE_DELIVERY_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
