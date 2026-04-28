import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const products = await query(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.created_at DESC
    `);

    // Map main_image to image_url for consistency
    const enhancedProducts = products.map(p => ({
        ...p,
        image_url: p.main_image || p.image_url || null
    }));

    return NextResponse.json(enhancedProducts);
  } catch (error) {
    console.error('PRODUCT_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, description, price, category_id, stock, is_featured, images, is_active, discount_price, seller_id } = body;

    const primaryImage = images && images.length > 0 ? images[0] : null;

    const result = await query(
      'INSERT INTO products (name, description, price, category_id, main_image, stock, is_featured, seller_id, is_active, discount_price) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, description, price, category_id, primaryImage, stock || 100, is_featured ? 1 : 0, seller_id || 1, is_active ?? 1, discount_price || null]
    );

    const productId = result.insertId;

    // Insert images
    if (images && images.length > 0) {
      for (const img of images) {
        await query('INSERT INTO product_images (product_id, image_url) VALUES (?, ?)', [productId, img]);
      }
    }

    // Insert variants
    if (variants && variants.length > 0) {
      for (const v of variants) {
        await query(
          'INSERT INTO product_variants (product_id, variant_name, variant_value, stock, price_adjustment) VALUES (?, ?, ?, ?, ?)',
          [productId, v.name, v.value, v.stock || 0, v.price_adjustment || 0]
        );
      }
    }

    // Log action
    await query('INSERT INTO admin_logs (admin_id, action, target_type, target_id) VALUES (?, ?, ?, ?)', 
      [1, 'created', 'product', productId]);

    return NextResponse.json({ message: 'Product created successfully', productId });
  } catch (error) {
    console.error('PRODUCT_POST_ERROR:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
