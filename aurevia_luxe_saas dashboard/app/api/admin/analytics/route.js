import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // 1. Calculate Total Platform Revenue (15% Commission from all orders)
        // Commission = SUM(item_price * quantity) * 0.15 where item_status = 'delivered'
        const revenueData = await query(`
            SELECT 
                SUM(price_at_purchase * quantity) as total_gross_sales,
                SUM(price_at_purchase * quantity * 0.15) as total_platform_commission
            FROM order_items
            WHERE item_status = 'delivered'
        `);

        // 2. Monthly Velocity (Commission this month)
        const monthlyData = await query(`
            SELECT 
                SUM(oi.price_at_purchase * oi.quantity * 0.15) as monthly_commission
            FROM order_items oi
            JOIN orders o ON oi.order_id = o.id
            WHERE oi.item_status = 'delivered'
            AND o.created_at >= DATE_FORMAT(CURDATE(), '%Y-%m-01')
        `);

        // 3. Pending Escrow (15% of all non-delivered orders)
        const escrowData = await query(`
            SELECT 
                SUM(price_at_purchase * quantity * 0.15) as pending_commission_escrow
            FROM order_items
            WHERE item_status IN ('pending', 'packed', 'shipped')
        `);

        // 4. Top Performing Boutiques (by platform revenue contribution)
        const topBoutiques = await query(`
            SELECT 
                s.store_name,
                s.store_logo,
                SUM(oi.price_at_purchase * oi.quantity) as total_sales,
                SUM(oi.price_at_purchase * oi.quantity * (s.commission_rate / 100)) as platform_earned
            FROM order_items oi
            JOIN sellers s ON oi.seller_id = s.id
            WHERE oi.item_status = 'delivered'
            GROUP BY s.id
            ORDER BY platform_earned DESC
            LIMIT 5
        `);

        // 5. Growth Category Analytics
        const categoryStats = await query(`
            SELECT 
                c.name as category,
                SUM(oi.price_at_purchase * oi.quantity) as revenue
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            JOIN categories c ON p.category_id = c.id
            WHERE oi.item_status = 'delivered'
            GROUP BY c.id
            ORDER BY revenue DESC
        `);

        return NextResponse.json({
            metrics: {
                total_gross: revenueData[0].total_gross_sales || 0,
                platform_wealth: revenueData[0].total_platform_commission || 0,
                monthly_velocity: monthlyData[0].monthly_commission || 0,
                pending_escrow: escrowData[0].pending_commission_escrow || 0
            },
            top_boutiques: topBoutiques,
            category_breakdown: categoryStats
        });

    } catch (error) {
        console.error('ADMIN_ANALYTICS_API_ERROR:', error);
        return NextResponse.json({ error: 'Internal Analytical Failure' }, { status: 500 });
    }
}
