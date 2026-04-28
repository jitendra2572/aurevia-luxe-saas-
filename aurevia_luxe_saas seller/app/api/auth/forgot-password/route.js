import { query } from '@/lib/db';
import { sendOTPEmail } from '@/lib/email';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Check if user exists
    const [user] = await query('SELECT * FROM users WHERE email = ?', [email]);
    if (!user) {
      return NextResponse.json({ error: 'User does not exist' }, { status: 404 });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Save/Update OTP
    await query(
      'INSERT INTO otps (email, otp, expiry) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE otp = ?, expiry = ?',
      [email, otp, expiry, otp, expiry]
    );

    // Send email
    await sendOTPEmail(email, otp, 'reset');

    return NextResponse.json({ message: 'Reset OTP sent to your email' }, { status: 200 });

  } catch (error) {
    console.error('FORGOT_PASSWORD_ERROR:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
