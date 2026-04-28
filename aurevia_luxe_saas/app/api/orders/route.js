import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { calculateRiskScore, getRiskTier, logFraudAttempt } from '@/lib/fraud';
import { NextResponse } from 'next/server';

function generateOrderNumber() {
    return 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

export async function POST(req) {
    try {
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized. Please login again.' }, { status: 401 });
        }

        const body = await req.json();
        const { total_amount, shipping_address, phone, items, payment_method, device_id } = body;

        // 1. Unified Fraud Risk Audit
        const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
        const riskScore = await calculateRiskScore({
            userId: authUser.id,
            ipAddress: ip,
            deviceId: device_id || 'unknown',
            orderAmount: total_amount,
            paymentMethod: payment_method
        });

        if (riskScore >= 80) {
            await logFraudAttempt(authUser.id, 'ORDER_BLOCK', riskScore, { body, ip });
            return NextResponse.json({ 
                error: 'Security Breach: Imperial Guard has blocked this transaction due to high risk signature.',
                risk_tier: getRiskTier(riskScore)
            }, { status: 403 });
        }

        if (!total_amount || !items || items.length === 0) {
            return NextResponse.json({ error: 'Order details missing' }, { status: 400 });
        }

        const order_number = generateOrderNumber();
        const payment_status = payment_method === 'cod' ? 'pending' : 'paid';

        // 2. Insert into main orders table
        const orderResult = await query(
            'INSERT INTO orders (user_id, order_id, total_amount, shipping_address, payment_method, payment_status, order_status, risk_score, ip_address, device_fingerprint) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [authUser.id, order_number, total_amount, JSON.stringify(shipping_address), payment_method.toUpperCase(), payment_status, 'pending', riskScore, ip, device_id || 'unknown']
        );

        const internalOrderId = orderResult.insertId;

        // 3. Process items and Sync Inventory
        for (const item of items) {
            const [product] = await query('SELECT seller_id, stock FROM products WHERE id = ?', [item.product_id]);
            const sellerId = product?.seller_id || 0;

            // Deduct Stock
            await query('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);

            await query(
                'INSERT INTO order_items (order_id, product_id, seller_id, quantity, price_at_purchase, item_status) VALUES (?, ?, ?, ?, ?, ?)',
                [internalOrderId, item.product_id, sellerId, item.quantity, item.price, 'pending']
            );
        }

        return NextResponse.json({ 
            message: 'Order placed successfully', 
            order_number,
            risk_audit: getRiskTier(riskScore)
        }, { status: 201 });

    } catch (error) {
        console.error('Create Order Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET(req) {
    try {
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized. Please login again.' }, { status: 401 });
        }

        // Fetch orders for user
        const orders = await query(
            'SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC',
            [authUser.id]
        );

        const ordersWithItems = await Promise.all(orders.map(async (order) => {
            const items = await query(`
                SELECT oi.*, p.name, p.main_image as image_url 
                FROM order_items oi 
                JOIN products p ON oi.product_id = p.id 
                WHERE oi.order_id = ?`, [order.id]);
            
            return { 
                ...order, 
                order_number: order.order_id, // Map for frontend
                status: order.order_status,   // Map for frontend
                items 
            };
        }));

        return NextResponse.json({ orders: ordersWithItems }, { status: 200 });

    } catch (error) {
        console.error('Fetch Orders Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
