import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { comparePassword, generateToken } from '@/lib/auth';

export async function POST(req) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Missing email or password' }, { status: 400 });
        }

        // Find user by email
        const users = await query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
        }

        const user = users[0];

        // Compare password
        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
        }

        // Generate token
        const token = generateToken({ id: user.id, user_id: user.user_id, email: user.email, role: user.role });

        return NextResponse.json({ 
            message: 'Login successful',
            token,
            user: { 
                id: user.id, 
                user_id: user.user_id, 
                name: user.name, 
                email: user.email, 
                address: user.address, 
                phone: user.phone, 
                role: user.role 
            }
        }, { status: 200 });

    } catch (error) {
        console.error('Login Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
