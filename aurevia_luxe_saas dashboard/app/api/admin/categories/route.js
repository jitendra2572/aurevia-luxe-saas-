import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const categories = await query('SELECT * FROM categories ORDER BY name ASC');
    return NextResponse.json(categories);
  } catch (error) {
    console.error('CATEGORIES_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { name, slug, parent_id, description } = await req.json();
    
    const result = await query(
      'INSERT INTO categories (name, slug, parent_id, description) VALUES (?, ?, ?, ?)',
      [name, slug, parent_id || null, description || '']
    );

    return NextResponse.json({ message: 'Category created', id: result.insertId });
  } catch (error) {
    console.error('CATEGORY_POST_ERROR:', error);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
