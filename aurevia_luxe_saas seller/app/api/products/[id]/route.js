import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    
    const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
    if (!seller) {
       return NextResponse.json({ error: 'Seller profile not found' }, { status: 404 });
    }
    const sellerId = seller.id;

    const products = await query(`
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      WHERE p.id = ? AND p.seller_id = ?
    `, [id, sellerId]);

    if (products.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const product = products[0];
    
    // Additional images if table exists
    try {
      const images = await query('SELECT image_url FROM product_images WHERE product_id = ? ORDER BY sort_order ASC', [id]);
      product.images = images.length > 0 ? images.map(img => img.image_url) : (product.main_image ? [product.main_image] : []);
    } catch (e) {
      product.images = product.main_image ? [product.main_image] : [];
    }
    
    return NextResponse.json(product);
  } catch (error) {
    console.error('FETCH_PRODUCT_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    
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
      status, 
      images 
    } = body;

    // Verify ownership
    const existing = await query('SELECT id, is_approved FROM products WHERE id = ? AND seller_id = ?', [id, sellerId]);
    if (existing.length === 0) {
      return NextResponse.json({ error: 'Unauthorized mutation' }, { status: 403 });
    }

    // Auto-approval logic for edits: If seller is verified, ensure product stays approved or becomes approved
    let newIsApproved = existing[0].is_approved;
    let newStatus = status || 'ACTIVE';
    
    if (isSellerVerified) {
       newIsApproved = 1;
       if (newStatus === 'PENDING') newStatus = 'ACTIVE';
    }

    await query(
      `UPDATE products SET 
        name = ?, description = ?, price = ?, 
        discount_price = ?, category_id = ?, stock_quantity = ?, 
        main_image = ?, status = ?, is_approved = ?, attributes = ?
       WHERE id = ? AND seller_id = ?`,
      [
        name, 
        description, 
        price, 
        discount_price || null, 
        category_id || null, 
        stock_quantity || 0, 
        main_image, 
        newStatus, 
        newIsApproved, 
        attributes, 
        id, 
        sellerId
      ]
    );

    // Update images if table exists
    if (images) {
      try {
        await query('DELETE FROM product_images WHERE product_id = ?', [id]);
        for (let i = 0; i < images.length; i++) {
          await query('INSERT INTO product_images (product_id, image_url, sort_order) VALUES (?, ?, ?)', [id, images[i], i]);
        }
      } catch (e) {
        console.error("error updating images", e);
      }
    }

    return NextResponse.json({ message: 'Catalog item updated and synchronized' });
  } catch (error) {
    console.error('UPDATE_PRODUCT_ERROR:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const [seller] = await query('SELECT id FROM sellers WHERE user_id = ?', [user.id]);
    if (!seller) {
       return NextResponse.json({ error: 'Seller not found' }, { status: 404 });
    }
    const sellerId = seller.id;

    const result = await query('DELETE FROM products WHERE id = ? AND seller_id = ?', [id, sellerId]);
    
    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Product not found or unauthorized' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Product removed from collection' });
  } catch (error) {
    console.error('DELETE_PRODUCT_ERROR:', error);
    return NextResponse.json({ error: 'Failed to remove product' }, { status: 500 });
  }
}
