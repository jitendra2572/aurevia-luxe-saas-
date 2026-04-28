import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req, { params }) {
    try {
        const { id: product_id } = await params;
        
        // Fetch product with category and seller info
        const products = await query(`
            SELECT p.*, c.name as category, s.store_name as brand_name, s.id as seller_id, s.store_logo, s.status as seller_status
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            LEFT JOIN sellers s ON p.seller_id = s.id
            WHERE p.id = ?`, [product_id]);

        if (products.length === 0) {
            return NextResponse.json({ error: 'Product not found' }, { status: 404 });
        }

        const product = products[0];

        // Fetch all product images
        const product_images = await query('SELECT image_url FROM product_images WHERE product_id = ? ORDER BY id ASC', [product_id]);
        const imageUrls = product_images.map(img => img.image_url);
        
        // Use main_image from products table or first from product_images table
        const primaryImage = (product.main_image && product.main_image.trim() !== "") 
            ? product.main_image 
            : (imageUrls.length > 0 ? imageUrls[0] : 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200');

        // Fetch variants
        const variants = await query('SELECT * FROM product_variants WHERE product_id = ?', [product_id]);
        
        // Fetch reviews
        const reviews = await query(`
            SELECT r.*, u.name as user_name 
            FROM reviews r 
            JOIN users u ON r.user_id = u.id 
            WHERE r.product_id = ?
        `, [product_id]);

        // Parse attributes
        let parsedAttributes = [];
        if (product.attributes) {
            try {
                const attrs = typeof product.attributes === 'string' ? JSON.parse(product.attributes) : product.attributes;
                Object.entries(attrs).forEach(([key, value]) => {
                    if (value) {
                       parsedAttributes.push({ 
                           label: key.charAt(0).toUpperCase() + key.slice(1).replace('_', ' '), 
                           value: Array.isArray(value) ? value.join(', ') : value 
                       });
                    }
                });
            } catch (e) {
                console.error("error parsing attributes", e);
            }
        }

        // Ensure Brand Label from sellers table takes precedence
        if (!parsedAttributes.find(a => a.label === 'Brand')) {
            parsedAttributes.push({ label: 'Brand', value: product.brand_name || 'Aurevia Luxe' });
        }
        
        if (!parsedAttributes.find(a => a.label === 'Category')) {
            parsedAttributes.push({ label: 'Category', value: product.category || 'Luxury Elite' });
        }
        parsedAttributes.push({ label: 'Legacy ID', value: `A-LUXE-${product.id}` });

        return NextResponse.json({
            ...product,
            images: imageUrls.length > 0 ? imageUrls : [product.main_image].filter(img => img && img.trim() !== ""), 
            primary_image: primaryImage,
            variants: variants.map(v => ({ id: v.id, name: v.variant_name, value: v.variant_value, stock: v.stock, price_adjustment: v.price_adjustment })),
            reviews: reviews.map(r => ({ id: r.id, user: r.user_name, rating: r.rating, comment: r.comment })),
            display_attributes: parsedAttributes,
            boutique_info: {
                id: product.seller_id,
                name: product.brand_name,
                logo: product.store_logo,
                verified: product.seller_status === 'verified'
            }
        });

    } catch (error) {
        console.error('Fetch Product Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    try {
        const { id: product_id } = await params;
        const body = await req.json();
        const { name, description, price, discount_price, category_id, main_image, stock_quantity, attributes, status, is_featured } = body;

        let updates = [];
        let values = [];

        if (name !== undefined) { updates.push('name = ?'); values.push(name); }
        if (description !== undefined) { updates.push('description = ?'); values.push(description); }
        if (price !== undefined) { updates.push('price = ?'); values.push(price); }
        if (discount_price !== undefined) { updates.push('discount_price = ?'); values.push(discount_price); }
        if (category_id !== undefined) { updates.push('category_id = ?'); values.push(category_id); }
        if (main_image !== undefined) { updates.push('main_image = ?'); values.push(main_image); }
        if (stock_quantity !== undefined) { updates.push('stock_quantity = ?'); values.push(stock_quantity); }
        if (attributes !== undefined) { updates.push('attributes = ?'); values.push(JSON.stringify(attributes)); }
        if (status !== undefined) { updates.push('status = ?'); values.push(status); }
        if (is_featured !== undefined) { updates.push('is_featured = ?'); values.push(is_featured); }

        if (updates.length === 0) return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
        values.push(product_id);
        
        await query(`UPDATE products SET ${updates.join(', ')} WHERE id = ?`, values);
        return NextResponse.json({ message: 'Product updated successfully' });
    } catch (error) {
        console.error('Update Product Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const { id: product_id } = await params;
        await query('DELETE FROM products WHERE id = ?', [product_id]);
        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Delete Product Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
