import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const reviews = await query(`
      SELECT r.*, u.name as user_name, p.name as product_name 
      FROM reviews r 
      JOIN users u ON r.user_id = u.id 
      JOIN products p ON r.product_id = p.id
      ORDER BY r.created_at DESC
    `);
    return NextResponse.json(reviews);
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PATCH(req) {
    try {
        const { id, is_approved } = await req.json();
        await query('UPDATE reviews SET is_approved = ? WHERE id = ?', [is_approved ? 1 : 0, id]);
        return NextResponse.json({ message: 'Review status updated' });
    } catch (err) {
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
