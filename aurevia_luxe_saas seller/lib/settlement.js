import { query } from './db';

/**
 * Settles an individual order item's earnings to the seller's wallet.
 */
export async function settleItemToSeller(orderId, orderItemId) {
    try {
        const [item] = await query(
            'SELECT oi.id, oi.price_at_purchase, oi.quantity, s.commission_rate, s.id as seller_row_id FROM order_items oi JOIN sellers s ON oi.seller_id = s.id WHERE oi.id = ? AND oi.order_id = ?',
            [orderItemId, orderId]
        );

        const grossAmount = item.price_at_purchase * item.quantity;
        const commissionRate = item.commission_rate || 15.00;
        const platformCut = grossAmount * (commissionRate / 100);
        const sellerNet = grossAmount - platformCut;

        await query('UPDATE sellers SET wallet_balance = wallet_balance + ? WHERE id = ?', [sellerNet, item.seller_row_id]);
        await query('UPDATE order_items SET seller_payout_status = "processed" WHERE id = ?', [orderItemId]);
        await query('INSERT INTO payouts (seller_id, amount, status, admin_note) VALUES (?, ?, ?, ?)', 
            [item.seller_row_id, sellerNet, 'paid', `Settlement for Order #${orderId} Item #${orderItemId}`]);

        return { success: true };
    } catch (e) { console.error(e); }
}
