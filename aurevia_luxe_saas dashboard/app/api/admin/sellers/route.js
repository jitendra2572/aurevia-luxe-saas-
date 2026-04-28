import { query } from '@/lib/db';
import { getAuthUser as getAuth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
        const user = getAuth(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const sellers = await query(`
            SELECT s.*, u.email, u.name as user_name
            FROM sellers s
            JOIN users u ON s.user_id = u.id
            ORDER BY s.created_at DESC
        `);

        return NextResponse.json(sellers);
    } catch (error) {
        console.error('ADMIN_SELLERS_FETCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        const user = getAuth(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
        }

        const { id, status, commission_rate } = await req.json();

        if (!id) return NextResponse.json({ error: 'Merchant ID is required' }, { status: 400 });

        const updates = [];
        const params = [];
        
        if (status) {
            updates.push("status = ?");
            params.push(status);
        }
        if (commission_rate !== undefined) {
            updates.push("commission_rate = ?");
            params.push(commission_rate);
        }

        if (updates.length > 0) {
            params.push(id);
            await query(`UPDATE sellers SET ${updates.join(', ')} WHERE id = ?`, params);
            return NextResponse.json({ message: 'Merchant updated successfully' });
        }

        return NextResponse.json({ error: 'No updates provided' }, { status: 400 });

    } catch (error) {
        console.error('ADMIN_SELLERS_PATCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
