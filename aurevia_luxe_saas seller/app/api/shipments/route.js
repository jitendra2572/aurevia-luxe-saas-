import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuth } from '@/lib/auth';

/**
 * POST /api/shipments
 * Seller marks an order as packed and generates a shipping label/tracking ID.
 * This simulates a Shiprocket or Delivery Partner integration.
 */
export async function POST(req) {
    try {
        const auth = await getAuth(req);
        if (!auth || auth.role !== 'seller') {
            return NextResponse.json({ error: 'Seller access required' }, { status: 403 });
        }

        const { order_id, carrier_name, estimated_delivery } = await req.json();

        if (!order_id) return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });

        // 1. GENERATE TRACKING ID (Mocking Shiprocket Response)
        const trackingId = `ALX-SHP-${Math.random().toString(36).substring(7).toUpperCase()}`;

        // 2. INSERT SHIPMENT LOG
        const shipmentResult = await query(`
            INSERT INTO shipments (order_id, tracking_id, carrier_name, shipping_status, estimated_delivery)
            VALUES (?, ?, ?, 'OUT_FOR_PICKUP', ?)
        `, [order_id, trackingId, carrier_name || 'Aurevia Luxe Logistics', estimated_delivery]);

        // 3. UPDATE ORDER & SELLER ORDER STATUS
        await query('UPDATE orders SET order_status = ? WHERE id = ?', ['shipped', order_id]);
        
        // Find seller order id for this specific seller and order
        await query('UPDATE seller_orders SET status = ? WHERE order_id = ? AND seller_id = ?', ['shipped', order_id, auth.id]);

        return NextResponse.json({ 
            message: 'Shipping label generated and tracking ID assigned.', 
            tracking_id: trackingId,
            shipment_id: shipmentResult.insertId 
        }, { status: 201 });

    } catch (error) {
        console.error('Shipment Generation Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
