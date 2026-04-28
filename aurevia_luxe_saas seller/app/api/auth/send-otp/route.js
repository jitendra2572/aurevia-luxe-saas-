import { query } from '@/lib/db';
import { sendOTPEmail } from '@/lib/email';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { email, type } = await req.json();

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

    // Save or update OTP in database
    await query(
      'INSERT INTO otps (email, otp, expiry) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE otp = ?, expiry = ?',
      [email, otp, expiry, otp, expiry]
    );

    // Send email
    await sendOTPEmail(email, otp, type || 'signup');

    return NextResponse.json({ message: 'OTP sent successfully' }, { status: 200 });

  } catch (error) {
    console.error('SEND_OTP_ERROR:', error);
    return NextResponse.json({ error: 'Failed to send OTP' }, { status: 500 });
  }
}
