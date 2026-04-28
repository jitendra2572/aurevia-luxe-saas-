import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
  try {
    const { id: product_id } = await params;
    
    // Fetch product with category name
    const products = await query(`
        SELECT p.*, c.name as category_name 
        FROM products p 
        LEFT JOIN categories c ON p.category_id = c.id 
        WHERE p.id = ?`, [product_id]);

    if (products.length === 0) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const product = products[0];

    // Fetch images
    const images = await query('SELECT image_url FROM product_images WHERE product_id = ? ORDER BY id ASC', [product_id]);
    product.images = images.map(img => img.image_url);

    // Fallback for image_url if missing
    if ((!product.image_url || product.image_url.trim() === "") && product.images.length > 0) {
        product.image_url = product.images[0];
    }

    // Fetch variants
    const variants = await query('SELECT * FROM product_variants WHERE product_id = ?', [product_id]);
    product.variants = variants.map(v => ({ id: v.id, name: v.variant_name, value: v.variant_value, stock: v.stock, price_adjustment: v.price_adjustment }));

    return NextResponse.json(product);

  } catch (error) {
    console.error('Fetch Product Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  try {
    const { id: product_id } = await params;
    const body = await req.json();
    
    const { 
        name, 
        description, 
        price, 
        discount_price,
        category_id, 
        stock, 
        material, 
        is_featured,
        images,
        variants
    } = body;

    // Dynamic update query builder
    let updates = [];
    let values = [];

    if (name !== undefined) { updates.push('name = ?'); values.push(name); }
    if (description !== undefined) { updates.push('description = ?'); values.push(description); }
    if (price !== undefined) { updates.push('price = ?'); values.push(price); }
    if (discount_price !== undefined) { updates.push('discount_price = ?'); values.push(discount_price); }
    if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
    if (stock !== undefined) { updates.push('stock = ?'); values.push(stock); }
    if (material !== undefined) { updates.push('material = ?'); values.push(material); }
    if (is_featured !== undefined) { updates.push('is_featured = ?'); values.push(is_featured ? 1 : 0); }

    if (updates.length > 0) {
        values.push(product_id);
        await query(
            `UPDATE products SET ${updates.join(', ')} WHERE id = ?`,
            values
        );
    }

    // Update images (simplest way: delete all and re-insert)
    if (images !== undefined) {
        await query('DELETE FROM product_images WHERE product_id = ?', [product_id]);
        if (images.length > 0) {
            // Update primary image_url in products table
            await query('UPDATE products SET image_url = ? WHERE id = ?', [images[0], product_id]);
            for (const img of images) {
                await query('INSERT INTO product_images (product_id, image_url) VALUES (?, ?)', [product_id, img]);
            }
        } else {
            // Clear primary image_url if no images left
            await query('UPDATE products SET image_url = NULL WHERE id = ?', [product_id]);
        }
    }

    // Update variants (simplest way: delete all and re-insert)
    if (variants !== undefined) {
        await query('DELETE FROM product_variants WHERE product_id = ?', [product_id]);
        if (variants.length > 0) {
            for (const v of variants) {
                await query(
                    'INSERT INTO product_variants (product_id, variant_name, variant_value, stock, price_adjustment) VALUES (?, ?, ?, ?, ?)',
                    [product_id, v.name, v.value, v.stock || 0, v.price_adjustment || 0]
                );
            }
        }
    }

    // Log action
    await query('INSERT INTO admin_logs (admin_id, action, target_type, target_id) VALUES (?, ?, ?, ?)', 
        [1, 'updated', 'product', product_id]);

    return NextResponse.json({ message: 'Product updated successfully' });

  } catch (error) {
    console.error('Update Product Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const { id: product_id } = await params;

    // Check if product exists
    const products = await query('SELECT id FROM products WHERE id = ?', [product_id]);
    if (products.length === 0) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Hard delete (will cascade to product_images and product_variants due to schema)
    await query('DELETE FROM products WHERE id = ?', [product_id]);

    // Log action
    await query('INSERT INTO admin_logs (admin_id, action, target_type, target_id) VALUES (?, ?, ?, ?)', 
        [1, 'deleted', 'product', product_id]);

    return NextResponse.json({ message: 'Product deleted successfully' });

  } catch (error) {
    console.error('Delete Product Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
