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

    if (user.role !== 'delivery_partner' && user.role !== 'admin') {
      return NextResponse.json({ error: 'Access denied. Delivery account required.' }, { status: 403 });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    let delivery_partner_id = null;
    if (user.role === 'delivery_partner') {
      const [partner] = await query('SELECT id FROM delivery_partners WHERE user_id = ?', [user.id]);
      delivery_partner_id = partner?.id;
      
      if (!delivery_partner_id) {
          return NextResponse.json({ error: 'Delivery profile not found.' }, { status: 403 });
      }
    }

    const token = signToken({ 
        id: user.id, 
        email: user.email, 
        role: user.role, 
        partner_id: delivery_partner_id 
    });

    const response = NextResponse.json({ 
      message: 'Login successful', 
      user: { id: user.id, name: user.name, email: user.email, role: user.role, partner_id: delivery_partner_id } 
    });

    response.cookies.set('aurevia_delivery_token', token, {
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
