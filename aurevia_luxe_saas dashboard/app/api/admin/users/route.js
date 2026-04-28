import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const users = await query(`
      SELECT id, name, email, role, avatar_url, address, phone, is_active, created_at 
      FROM users 
      ORDER BY created_at DESC
    `);

    return NextResponse.json(users);
  } catch (error) {
    console.error('USER_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { id, is_active, role } = await req.json();
    
    await query(
      'UPDATE users SET is_active = ?, role = ? WHERE id = ?',
      [is_active ? 1 : 0, role, id]
    );

    return NextResponse.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('USER_UPDATE_ERROR:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}
