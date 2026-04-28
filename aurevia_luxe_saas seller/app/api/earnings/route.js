import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'seller') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }
        
        const [seller] = await query('SELECT id, wallet_balance, commission_rate FROM sellers WHERE user_id = ?', [user.id]);
        if (!seller) {
            return NextResponse.json({ error: 'Seller not found' }, { status: 404 });
        }
        const sellerId = seller.id;

        // Fetch all order items and calculate total earnings & escrow
        const items = await query('SELECT price_at_purchase, quantity, item_status, created_at FROM order_items WHERE seller_id = ?', [sellerId]);
        
        // Default commission if not set is 15% (0.85 multiplier for seller)
        const commission = seller.commission_rate || 15.00;
        const multiplier = (100 - commission) / 100;

        let totalEarned = 0;
        let pendingEscrow = 0;
        let totalSalesCount = items.length;

        // Payout history (mock for now or based on existing logic)
        const payouts = []; 

        // Current totals
        items.forEach(item => {
            const net = (item.price_at_purchase * item.quantity) * multiplier;
            if (item.item_status === 'delivered') {
                totalEarned += net;
            } else if (item.item_status === 'pending' || item.item_status === 'packed' || item.item_status === 'shipped') {
                pendingEscrow += net;
            }
        });

        // Historical Data for Charts (Last 7 Days)
        const chartData = await query(`
            SELECT 
                DATE(created_at) as date,
                SUM(price_at_purchase * quantity) * ? as earnings
            FROM order_items
            WHERE seller_id = ? 
            AND created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
            GROUP BY DATE(created_at)
            ORDER BY DATE(created_at) ASC
        `, [multiplier, sellerId]);

        // Top Selling Products
        const topProducts = await query(`
            SELECT 
                p.name,
                p.main_image,
                SUM(oi.quantity) as total_sold,
                SUM(oi.price_at_purchase * oi.quantity) * ? as total_revenue
            FROM order_items oi
            JOIN products p ON oi.product_id = p.id
            WHERE oi.seller_id = ?
            GROUP BY oi.product_id
            ORDER BY total_sold DESC
            LIMIT 3
        `, [multiplier, sellerId]);

        return NextResponse.json({
            balance: {
                available: seller.wallet_balance,
                total_earned: totalEarned,
                escrow: pendingEscrow
            },
            totalSalesCount,
            commission_rate: commission,
            chartRecords: chartData,
            payouts: payouts,
            topProducts: topProducts
        });

    } catch (error) {
        console.error('EARNINGS_API_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
