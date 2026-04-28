import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function PATCH(req, { params }) {
    try {
        const user = getAuthUser(req);
        if (!user || user.role !== 'admin') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const { status } = await req.json();

        // Valid statuses: 'pending', 'verified', 'suspended', 'rejected'
        const validStatuses = ['pending', 'verified', 'suspended', 'rejected'];
        if (!validStatuses.includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        await query('UPDATE sellers SET status = ? WHERE id = ?', [status, id]);

        return NextResponse.json({ message: `Seller status updated to ${status}` });
    } catch (error) {
        console.error('ADMIN_SELLER_PATCH_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
