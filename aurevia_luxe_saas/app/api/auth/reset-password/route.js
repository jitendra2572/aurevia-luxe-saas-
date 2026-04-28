import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(req) {
    try {
        const { email, otp, newPassword } = await req.json();

        if (!email || !otp || !newPassword) {
            return NextResponse.json({ error: 'Missing email, otp or new password' }, { status: 400 });
        }

        // Verify OTP
        const otps = await query('SELECT * FROM otps WHERE email = ? AND otp = ? AND expiry > ?', [email, otp, new Date()]);

        if (otps.length === 0) {
            return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 401 });
        }

        // Find user
        const users = await query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const user = users[0];

        // Hash new password
        const hashedPassword = await hashPassword(newPassword);

        // Update password in DB
        await query(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, user.id]
        );

        // Delete OTP
        await query('DELETE FROM otps WHERE email = ?', [email]);

        return NextResponse.json({ message: 'Password reset successful' }, { status: 200 });

    } catch (error) {
        console.error('Reset Password Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
