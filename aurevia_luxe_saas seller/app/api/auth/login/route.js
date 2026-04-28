import { query } from '@/lib/db';
import { comparePassword, signToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const [user] = await query('SELECT * FROM users WHERE email = ?', [email]);

    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    if (user.role !== 'admin' && user.role !== 'seller') {
      return NextResponse.json({ error: 'Access denied.' }, { status: 403 });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    let seller_id = null;
    if (user.role === 'seller') {
      const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
      seller_id = seller?.id;
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role, seller_id });

    const response = NextResponse.json({ 
      message: 'Login successful', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role, seller_id } 
    });

    response.cookies.set('aurevia_seller_token', token, {
       httpOnly: true,
       secure: process.env.NODE_ENV === 'production',
       maxAge: 60 * 60 * 24 * 7, // 1 week
       path: '/',
    });

    return response;
  } catch (error) {
    console.error('LOGIN_ERROR:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
