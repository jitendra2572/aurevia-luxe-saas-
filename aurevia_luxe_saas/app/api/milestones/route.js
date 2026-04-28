import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const milestones = await query('SELECT * FROM milestones ORDER BY sort_order ASC');
        return NextResponse.json(milestones);
    } catch (error) {
        console.error('Milestones Error:', error);
        return NextResponse.json({ error: 'Failed to fetch milestones' }, { status: 500 });
    }
}
