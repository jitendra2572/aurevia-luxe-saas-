import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const inquiries = await query('SELECT * FROM inquiries ORDER BY created_at DESC');
    return NextResponse.json(inquiries);
  } catch (error) {
    console.error('INQUIRIES_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function PATCH(req) {
    try {
        const { id, status } = await req.json();
        await query('UPDATE inquiries SET status = ? WHERE id = ?', [status, id]);
        return NextResponse.json({ message: 'Status updated' });
    } catch (err) {
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
