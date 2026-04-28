import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendOTPEmail } from '@/lib/email';

export async function POST(req) {
    try {
        const { email, type } = await req.json(); // Type follows 'signup' or 'reset'

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        // Check if user exists (if reset) or should not exist (if signup)
        const users = await query('SELECT * FROM users WHERE email = ?', [email]);
        if (type === 'signup' && users.length > 0) {
            return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
        }
        if (type === 'reset' && users.length === 0) {
            return NextResponse.json({ error: 'Email not found' }, { status: 404 });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const expiry = new Date(Date.now() + 600000); // 10 minutes

        // Insert/Update OTP in database
        await query(
            'INSERT INTO otps (email, otp, expiry) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE otp = ?, expiry = ?',
            [email, otp, expiry, otp, expiry]
        );

        // Send Email
        await sendOTPEmail(email, otp, type);

        return NextResponse.json({ message: 'OTP sent to your email' }, { status: 200 });

    } catch (error) {
        console.error('Send OTP Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
