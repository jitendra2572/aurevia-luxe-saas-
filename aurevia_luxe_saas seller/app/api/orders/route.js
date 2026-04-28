import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { settleItemToSeller } from '@/lib/settlement';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'seller') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        
        const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
        if (!seller) {
            return NextResponse.json({ error: 'Seller not found' }, { status: 404 });
        }
        const sellerId = seller.id;

        // Get all items belonging to this seller
        const items = await query(`
            SELECT 
                oi.*, 
                p.name as product_name, 
                p.main_image as image_url,
                o.order_id as public_order_id,
                o.shipping_address,
                o.payment_method,
                o.payment_status,
                o.created_at as order_date,
                u.full_name as customer_name,
                u.email as customer_email,
                u.phone as customer_phone
            FROM order_items oi
            JOIN orders o ON oi.order_id = o.id
            JOIN products p ON oi.product_id = p.id
            JOIN users u ON o.user_id = u.id
            WHERE oi.seller_id = ?
            ORDER BY o.created_at DESC
        `, [sellerId]);

        // Group items by order_id
        const orderMap = {};
        items.forEach(item => {
            if (!orderMap[item.order_id]) {
                orderMap[item.order_id] = {
                    id: item.order_id,
                    order_number: item.public_order_id,
                    customer_name: item.customer_name,
                    customer_email: item.customer_email,
                    customer_phone: item.customer_phone,
                    shipping_address: item.shipping_address,
                    payment_method: item.payment_method,
                    payment_status: item.payment_status,
                    created_at: item.order_date,
                    items: [],
                    total_seller_amount: 0,
                    status: item.item_status, // Individual item status tracked
                    tracking_id: item.tracking_id,
                    carrier_name: item.carrier_name
                };
            }
            orderMap[item.order_id].items.push(item);
            orderMap[item.order_id].total_seller_amount += Number(item.price_at_purchase) * item.quantity;
        });

        const orders = Object.values(orderMap);

        return NextResponse.json(orders);
    } catch (error) {
        console.error('SELLER_ORDERS_GET_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'seller') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        
        const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
        if (!seller) {
            return NextResponse.json({ error: 'Seller not found' }, { status: 404 });
        }
        const sellerId = seller.id;

        const { order_id, status, tracking_id, carrier_name } = await req.json();

        // Valid statuses according to schema: 'pending','packed','shipped','delivered','returned','refund_requested'
        const validStatuses = ['pending', 'packed', 'shipped', 'delivered', 'returned', 'refund_requested'];
        
        let updates = [];
        let values = [];

        if (status && validStatuses.includes(status)) {
            updates.push('item_status = ?');
            values.push(status);
        }

        if (tracking_id !== undefined) {
            updates.push('tracking_id = ?');
            values.push(tracking_id || null);
        }

        if (carrier_name !== undefined) {
            updates.push('carrier_name = ?');
            values.push(carrier_name || null);
        }

        if (updates.length > 0) {
            values.push(order_id, sellerId);
            await query(
                `UPDATE order_items SET ${updates.join(', ')} WHERE order_id = ? AND seller_id = ?`,
                values
            );

            // Trigger settlement if status is delivered
            if (status === 'delivered') {
                const affectedItems = await query('SELECT id FROM order_items WHERE order_id = ? AND seller_id = ? AND seller_payout_status != "processed"', [order_id, sellerId]);
                for (const item of affectedItems) {
                    await settleItemToSeller(order_id, item.id);
                }
            }
        }

        return NextResponse.json({ message: 'Logistics updated successfully' });
    } catch (error) {
        console.error('SELLER_ORDERS_PATCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
