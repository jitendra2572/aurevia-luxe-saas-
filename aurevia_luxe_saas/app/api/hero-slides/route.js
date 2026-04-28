import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const slides = await query('SELECT * FROM hero_slides WHERE is_active = 1 ORDER BY sort_order ASC');
        return NextResponse.json(slides);
    } catch (error) {
        console.error('Hero Slides Error:', error);
        return NextResponse.json({ error: 'Failed to fetch hero slides' }, { status: 500 });
    }
}
