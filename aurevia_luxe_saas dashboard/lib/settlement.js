import { query } from './db';

/**
 * Settles an individual order item's earnings to the seller's wallet.
 * This should be called when order_item.item_status is updated to 'delivered'.
 */
export async function settleItemToSeller(orderId, orderItemId) {
    try {
        const [item] = await query(
            'SELECT oi.*, s.commission_rate, s.id as seller_row_id FROM order_items oi JOIN sellers s ON oi.seller_id = s.id WHERE oi.id = ? AND oi.order_id = ?',
            [orderItemId, orderId]
        );

        if (!item) throw new Error('Order item not found for settlement');
        if (item.seller_payout_status === 'processed') return { message: 'Already settled' };

        const grossAmount = item.price_at_purchase * item.quantity;
        const commissionRate = item.commission_rate || 15.00;
        const platformCut = grossAmount * (commissionRate / 100);
        const sellerNet = grossAmount - platformCut;

        await query('UPDATE sellers SET wallet_balance = wallet_balance + ? WHERE id = ?', [sellerNet, item.seller_row_id]);
        await query('UPDATE order_items SET seller_payout_status = "processed", earliest_payout_date = CURRENT_TIMESTAMP WHERE id = ?', [orderItemId]);
        await query('INSERT INTO payouts (seller_id, amount, status, admin_note) VALUES (?, ?, ?, ?)', 
            [item.seller_row_id, sellerNet, 'paid', `Settlement for Order #${orderId} Item #${orderItemId}`]);

        return { success: true, net_settled: sellerNet };
    } catch (error) {
        console.error('SETTLEMENT_ERROR:', error);
        throw error;
    }
}
