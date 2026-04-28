import { query } from '@/lib/db';
import { hashPassword, signToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { 
      name, email, password, shop_name, description, 
      gst_number, bank_account_number, ifsc_code, bank_name, account_holder_name, otp
    } = await req.json();

    if (!otp) {
      return NextResponse.json({ error: 'OTP is required' }, { status: 400 });
    }

    // Verify OTP
    const [otpRow] = await query('SELECT * FROM otps WHERE email = ? AND otp = ? AND expiry > ?', [email, otp, new Date()]);
    if (!otpRow) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 401 });
    }

    // Check if user exists
    const [existingUser] = await query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
    const slug = shop_name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    // 1. Create User as 'seller'
    const userResult = await query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, 'seller']
    );
    const userId = userResult.insertId;

    // 2. Create Seller Profile
    const sellerResult = await query(
      `INSERT INTO sellers (
        user_id, store_name, slug, store_description, gst_number, 
        bank_account_number, ifsc_code, bank_name, account_holder_name, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId, shop_name, slug, description, gst_number, 
        bank_account_number, ifsc_code, bank_name, account_holder_name, 'pending'
      ]
    );
    const sellerId = sellerResult.insertId;

    // 4. Initialize Wallet Balance (already handled by DEFAULT 0.00 in schema, but we ensure sellerId is available)
    // Removed seller_earnings_balance as it doesn't exist in the schema.

    // 5. Clean up OTP
    await query('DELETE FROM otps WHERE email = ?', [email]);

    // 6. Send Welcome email
    try {
      const { sendWelcomeEmail } = await import('@/lib/email');
      await sendWelcomeEmail(email, name);
    } catch (e) {
      console.error('WELCOME_EMAIL_ERROR:', e);
    }

    const token = signToken({ id: userId, email, role: 'seller', seller_id: sellerId });

    const response = NextResponse.json({ 
      message: 'Seller registration successful. Awaiting admin approval.', 
      user: { id: userId, name, email, role: 'seller', seller_id: sellerId },
      token
    }, { status: 201 });

    response.cookies.set('aurevia_seller_token', token, {
       httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
       maxAge: 60 * 60 * 24 * 7,
       path: '/',
    });

    return response;
  } catch (error) {
    console.error('SELLER_REGISTRATION_ERROR:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
