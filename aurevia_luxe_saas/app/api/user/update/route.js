import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function PUT(req) {
    try {
        const authUser = getAuthUser(req);
        if (!authUser) {
            return NextResponse.json({ error: 'Unauthorized. Please login again.' }, { status: 401 });
        }

        const { name, email, address, phone, avatar_url } = await req.json();

        if (!name || !email) {
            return NextResponse.json({ error: 'Missing name or email' }, { status: 400 });
        }

        // Check if user already exists with this email (if they changed it)
        if (email !== authUser.email) {
            const existingUsers = await query('SELECT * FROM users WHERE email = ?', [email]);
            if (existingUsers.length > 0) {
                return NextResponse.json({ error: 'User with this email already exists' }, { status: 400 });
            }
        }

        // Update name, email, address, phone, and avatar_url in DB
        await query(
            'UPDATE users SET name = ?, email = ?, address = ?, phone = ?, avatar_url = ? WHERE id = ?',
            [name, email, address, phone, avatar_url, authUser.id]
        );

        return NextResponse.json({ 
            message: 'Profile updated successfully',
            user: { id: authUser.id, name, email, address, phone, avatar_url, role: authUser.role }
        }, { status: 200 });

    } catch (error) {
        console.error('Update Profile Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
