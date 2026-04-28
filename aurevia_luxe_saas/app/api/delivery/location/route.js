import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        const user = getAuthUser(req);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { lat, lng } = await req.json();
        
        // Admins might not have partner_id
        if (user.role === 'delivery_partner' && user.partner_id) {
            await query('UPDATE delivery_partners SET current_lat = ?, current_lng = ?, last_location_update = CURRENT_TIMESTAMP WHERE id = ?', [lat, lng, user.partner_id]);
        }

        return NextResponse.json({ message: 'Location updated' });
    } catch (error) {
        console.error('UPDATE_LOCATION_ERROR:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
