import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const coupons = await query('SELECT * FROM coupons ORDER BY created_at DESC');
    return NextResponse.json(coupons);
  } catch (error) {
    console.error('COUPONS_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { code, discount_type, discount_value, min_purchase, expiry_date, usage_limit } = await req.json();
    const result = await query(
      'INSERT INTO coupons (code, discount_type, discount_value, min_purchase, expiry_date, usage_limit) VALUES (?, ?, ?, ?, ?, ?)',
      [code, discount_type, discount_value, min_purchase, expiry_date, usage_limit]
    );
    return NextResponse.json({ message: 'Coupon created', id: result.insertId });
  } catch (err) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function DELETE(req) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        await query('DELETE FROM coupons WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Coupon deleted' });
    } catch (err) {
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
