import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const faqs = await query('SELECT * FROM faqs ORDER BY category, sort_order ASC');
    return NextResponse.json(faqs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { category, question, answer, sort_order } = await req.json();
    await query(
      'INSERT INTO faqs (category, question, answer, sort_order) VALUES (?, ?, ?, ?)',
      [category, question, answer, sort_order || 0]
    );
    return NextResponse.json({ message: 'FAQ added' });
  } catch (err) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function DELETE(req) {
   const { searchParams } = new URL(req.url);
   const id = searchParams.get('id');
   await query('DELETE FROM faqs WHERE id = ?', [id]);
   return NextResponse.json({ message: 'Deleted' });
}
