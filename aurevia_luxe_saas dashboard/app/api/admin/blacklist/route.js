import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser as getAuth } from '@/lib/auth';

/**
 * GET /api/admin/blacklist
 * Fetch all entries in the global blacklist
 */
export async function GET(req) {
    try {
        const auth = getAuth(req);
        if (!auth || auth.role !== 'admin') {
            return NextResponse.json({ error: 'Auth required' }, { status: 403 });
        }
        const blacklist = await query('SELECT * FROM blacklist ORDER BY created_at DESC');
        return NextResponse.json({ blacklist });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch blacklist' }, { status: 500 });
    }
}

/**
 * POST /api/admin/blacklist
 * Add a new entity (IP, Device, Mobile, Address) to the global blacklist
 */
export async function POST(req) {
    try {
        const auth = getAuth(req);
        if (!auth || auth.role !== 'admin') return NextResponse.json({ error: 'Auth required' }, { status: 403 });
        const { type, value, reason } = await req.json();
        
        if (!type || !value) {
            return NextResponse.json({ error: 'Type and value are required' }, { status: 400 });
        }

        const result = await query(
            'INSERT INTO blacklist (type, value, reason) VALUES (?, ?, ?)',
            [type, value, reason || 'Manual Admin Block']
        );

        return NextResponse.json({ 
            message: 'Block added successfully', 
            id: result.insertId 
        }, { status: 201 });

    } catch (error) {
        console.error('Blacklist Add Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

/**
 * DELETE /api/admin/blacklist (using query params)
 * Remove an item from the blacklist
 */
export async function DELETE(req) {
    try {
        const auth = getAuth(req);
        if (!auth || auth.role !== 'admin') return NextResponse.json({ error: 'Auth required' }, { status: 403 });
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ error: 'ID is required' }, { status: 400 });

        await query('DELETE FROM blacklist WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Item removed from blacklist' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to remove item' }, { status: 500 });
    }
}
