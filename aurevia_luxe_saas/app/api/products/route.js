import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category');
        const gender = searchParams.get('gender');
        const search = searchParams.get('search');
        const sort = searchParams.get('sort');
        const isFeatured = searchParams.get('featured') === 'true' || searchParams.get('is_featured') === 'true';

        let sql = 'SELECT p.*, c.name as category_name FROM products p JOIN categories c ON p.category_id = c.id WHERE 1=1';
        const params = [];

        if (category) {
            sql += ' AND (c.slug = ? OR c.parent_id = (SELECT id FROM categories WHERE slug = ?))';
            params.push(category, category);
        }
        
        if (gender) {
            sql += ' AND (p.gender = ? OR p.gender = "unisex")';
            params.push(gender);
        }

        if (isFeatured) {
            sql += ' AND p.is_featured = 1';
        }

        if (search) {
            sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }

        if (sort === 'price_asc') {
            sql += ' ORDER BY p.price ASC';
        } else if (sort === 'price_desc') {
            sql += ' ORDER BY p.price DESC';
        } else {
            sql += ' ORDER BY p.created_at DESC';
        }

        const products = await query(sql, params);

        // Map main_image to image_url for frontend compatibility
        const enhancedProducts = products.map(p => ({
            ...p,
            image_url: p.main_image || p.image_url || null
        }));

        return NextResponse.json(enhancedProducts);

    } catch (error) {
        console.error('Products API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

// POST for Admin only
export async function POST(req) {
    try {
        const { name, description, price, category_id, image_url, stock, is_featured, seller_id, is_active, discount_price } = await req.json();

        const result = await query(
            'INSERT INTO products (name, description, price, category_id, main_image, stock, is_featured, seller_id, is_active, discount_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [name, description, price, category_id, image_url, stock, is_featured || 0, seller_id || 1, is_active ?? 1, discount_price || null]
        );

        return NextResponse.json({ message: 'Product created', id: result.insertId }, { status: 201 });

    } catch (error) {
        console.error('Product POST Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
