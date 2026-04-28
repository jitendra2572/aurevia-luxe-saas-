import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
    if (!seller) {
       return NextResponse.json({ error: 'Seller profile not found' }, { status: 404 });
    }
    const sellerId = seller.id;

    const products = await query(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.seller_id = ?
      ORDER BY p.created_at DESC
    `, [sellerId]);

    // Parse attributes
    products.forEach(p => {
        if (typeof p.attributes === 'string') {
          try {
            p.attributes = JSON.parse(p.attributes);
          } catch(e) {
            p.attributes = {};
          }
        }
        p.images = p.main_image ? [p.main_image] : [];
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error('SELLER_PRODUCT_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
       return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [seller] = await query('SELECT id, status FROM sellers WHERE user_id = ?', [user.id]);
    if (!seller) {
       return NextResponse.json({ error: 'Seller profile not found' }, { status: 404 });
    }
    const sellerId = seller.id;
    const isSellerVerified = seller.status === 'verified';

    const body = await req.json();
    const { 
      name, 
      description, 
      price, 
      discount_price,
      category_id, 
      stock_quantity, 
      attributes, 
      main_image, 
      sku, 
      images 
    } = body;

    const slug = `${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now()}`;
    
    // Auto-approval logic: If seller is verified, set ACTIVE and is_approved=1
    const status = isSellerVerified ? 'ACTIVE' : 'PENDING';
    const is_approved = isSellerVerified ? 1 : 0;

    const result = await query(
      `INSERT INTO products (
        seller_id, category_id, name, slug, description, 
        price, discount_price, sku, stock_quantity, 
        status, is_approved, main_image, attributes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        sellerId, 
        category_id || null, 
        name, 
        slug, 
        description, 
        price, 
        discount_price || null, 
        sku || `SKU-${Date.now()}`, 
        stock_quantity || 0,
        status, 
        is_approved, 
        main_image, 
        attributes
      ]
    );

    const productId = result.insertId;

    // Handle additional images if table exists
    if (images && images.length > 1) {
      try {
        for (let i = 0; i < images.length; i++) {
          await query('INSERT INTO product_images (product_id, image_url, sort_order) VALUES (?, ?, ?)', [productId, images[i], i]);
        }
      } catch (e) {
        console.error("error saving additional images", e);
      }
    }

    return NextResponse.json({ 
      message: 'Product created successfully', 
      productId, 
      status: status 
    });
  } catch (error) {
    console.error('SELLER_PRODUCT_POST_ERROR:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
