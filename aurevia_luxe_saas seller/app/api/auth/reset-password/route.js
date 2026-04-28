import { query } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { email, otp, newPassword } = await req.json();

    if (!email || !otp || !newPassword) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Verify OTP
    const [otpRow] = await query('SELECT * FROM otps WHERE email = ? AND otp = ? AND expiry > ?', [email, otp, new Date()]);
    if (!otpRow) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 401 });
    }

    // Check if user exists
    const [user] = await query('SELECT id FROM users WHERE email = ?', [email]);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Hash and update password
    const hashedPassword = await hashPassword(newPassword);
    await query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, user.id]);

    // Cleanup OTP
    await query('DELETE FROM otps WHERE email = ?', [email]);

    return NextResponse.json({ message: 'Password reset successful' }, { status: 200 });

  } catch (error) {
    console.error('RESET_PASSWORD_ERROR:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
