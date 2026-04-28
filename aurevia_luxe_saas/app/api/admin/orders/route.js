import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
    try {
        const authUser = getAuthUser(req);
        if (!authUser || authUser.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized Access to Bureau Records' }, { status: 403 });
        }

        // Fetch all orders with user names
        const orders = await query(`
            SELECT o.*, u.name as patron 
            FROM orders o 
            JOIN users u ON o.user_id = u.id 
            ORDER BY o.created_at DESC
        `);

        // Fetch items for each order
        const ordersWithItems = await Promise.all(orders.map(async (order) => {
            const items = await query(`
                SELECT oi.*, p.name 
                FROM order_items oi 
                JOIN products p ON oi.product_id = p.id 
                WHERE oi.order_id = ?`, [order.id]);
            return { ...order, items };
        }));

        return NextResponse.json({ orders: ordersWithItems }, { status: 200 });

    } catch (error) {
        console.error('Admin Fetch Orders Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
