import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const revenue = await query('SELECT SUM(final_amount) as total FROM orders WHERE status != "cancelled"');
    const orders = await query('SELECT COUNT(*) as total FROM orders');
    const products = await query('SELECT COUNT(*) as total FROM products');
    const users = await query('SELECT COUNT(*) as total FROM users');
    
    const recentOrders = await query(`
      SELECT o.id, u.name as user_name, o.final_amount, o.status, o.created_at 
      FROM orders o 
      JOIN users u ON o.user_id = u.id 
      ORDER BY o.created_at DESC 
      LIMIT 5
    `);

    const topProducts = await query(`
      SELECT p.id, p.name, p.price, p.image_url, COUNT(oi.product_id) as sales_count
      FROM products p
      JOIN order_items oi ON p.id = oi.product_id
      GROUP BY p.id
      ORDER BY sales_count DESC
      LIMIT 3
    `);

    return NextResponse.json({
      revenue: (revenue && revenue[0] && revenue[0].total) || 0,
      orders: (orders && orders[0] && orders[0].total) || 0,
      products: (products && products[0] && products[0].total) || 0,
      users: (users && users[0] && users[0].total) || 0,
      recentOrders: recentOrders || [],
      topProducts: topProducts || []
    });
  } catch (error) {
    console.error('STATS_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard stats', details: error.message }, { status: 500 });
  }
}
