import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const faqs = await query('SELECT * FROM faqs WHERE is_active = 1 ORDER BY category, sort_order ASC');
        return NextResponse.json(faqs);
    } catch (error) {
        console.error('FAQ Error:', error);
        return NextResponse.json({ error: 'Failed' }, { status: 500 });
    }
}
