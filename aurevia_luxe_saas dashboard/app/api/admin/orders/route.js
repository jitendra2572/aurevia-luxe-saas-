import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const orders = await query(`
      SELECT o.*, u.name as user_name 
      FROM orders o 
      LEFT JOIN users u ON o.user_id = u.id 
      ORDER BY o.created_at DESC
    `);

    const orderIds = orders.map(o => o.id);
    if (orderIds.length > 0) {
      const allItems = await query(`
        SELECT oi.*, p.name as product_name, pv.variant_value 
        FROM order_items oi 
        LEFT JOIN products p ON oi.product_id = p.id 
        LEFT JOIN product_variants pv ON oi.variant_id = pv.id 
        WHERE oi.order_id IN (${orderIds.join(',')})
      `);

      for (const order of orders) {
        order.items = allItems.filter(item => item.order_id === order.id);
      }
    }

    return NextResponse.json(orders);
  } catch (error) {
    console.error('ORDER_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}
