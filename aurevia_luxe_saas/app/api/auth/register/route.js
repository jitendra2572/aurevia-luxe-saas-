import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword, generateToken, generateUniqueUserId } from '@/lib/auth';
import { sendWelcomeEmail } from '@/lib/email';

export async function POST(req) {
    try {
        const { name, email, password, otp } = await req.json();

        if (!name || !email || !password || !otp) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Verify OTP
        const otps = await query('SELECT * FROM otps WHERE email = ? AND otp = ? AND expiry > ?', [email, otp, new Date()]);

        if (otps.length === 0) {
            return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 401 });
        }

        // Check if user already exists
        const existingUsers = await query('SELECT * FROM users WHERE email = ?', [email]);

        if (existingUsers && existingUsers.length > 0) {
            return NextResponse.json({ error: 'User already exists' }, { status: 409 });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);
        const uniqueId = generateUniqueUserId();

        // Insert user
        const result = await query(
            'INSERT INTO users (user_id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
            [uniqueId, name, email, hashedPassword, 'user']
        );

        const userId = result.insertId;
        const token = generateToken({ id: userId, user_id: uniqueId, email, role: 'user' });

        // Clean up OTP
        await query('DELETE FROM otps WHERE email = ?', [email]);

        // Send Welcome email
        await sendWelcomeEmail(email, name);

        return NextResponse.json({ 
            message: 'User registered successfully',
            token,
            user: { id: userId, user_id: uniqueId, name, email, role: 'user' }
        }, { status: 201 });

    } catch (error) {
        console.error('Registration API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
