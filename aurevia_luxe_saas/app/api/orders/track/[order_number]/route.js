import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req, { params }) {
    try {
        const { order_number } = await params;

        if (!order_number) {
            return NextResponse.json({ error: 'Order number is required' }, { status: 400 });
        }

        // Fetch limited info for public tracking
        const orders = await query(
            'SELECT order_number, status, tracking_number, created_at FROM orders WHERE order_number = ?',
            [order_number]
        );

        if (orders.length === 0) {
            return NextResponse.json({ error: 'Order not found' }, { status: 404 });
        }

        const order = orders[0];

        return NextResponse.json({
            order_number: order.order_number,
            status: order.status,
            tracking_number: order.tracking_number,
            created_at: order.created_at
        }, { status: 200 });

    } catch (error) {
        console.error('Public Tracking Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
