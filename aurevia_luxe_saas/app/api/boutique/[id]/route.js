import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(req, { params }) {
    try {
        const { id: seller_id } = await params;
        
        // Fetch seller/boutique info
        const sellers = await query(`
            SELECT s.*, u.name as curator_name, u.avatar_url 
            FROM sellers s 
            JOIN users u ON s.user_id = u.id 
            WHERE s.id = ? AND s.status != 'rejected'
        `, [seller_id]);

        if (sellers.length === 0) {
            return NextResponse.json({ error: 'Boutique not found' }, { status: 404 });
        }

        const boutique = sellers[0];

        // Fetch products for this boutique
        // Only show active/verified products
        const products = await query(`
            SELECT p.id, p.name, p.price, p.discount_price, p.main_image, p.category_id, c.name as category_name
            FROM products p
            LEFT JOIN categories c ON p.category_id = c.id
            WHERE p.seller_id = ? AND p.status = 'active'
            ORDER BY p.created_at DESC
        `, [seller_id]);

        // Calculate stats
        const collections_count = [...new Set(products.map(p => p.category_name))].length;

        return NextResponse.json({
            info: {
                id: boutique.id,
                name: boutique.store_name,
                description: boutique.store_description,
                logo: boutique.store_logo,
                banner: boutique.banner_url || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070',
                verified: boutique.status === 'verified',
                curator: boutique.curator_name,
                curator_image: boutique.avatar_url,
                since: new Date(boutique.created_at).getFullYear(),
                rating: boutique.rating || 5.0
            },
            stats: {
                artifacts_total: products.length,
                collections_count: collections_count,
            },
            products: products
        });

    } catch (error) {
        console.error('BOUTIQUE_API_ERROR:', error);
        return NextResponse.json({ error: 'Internal Synchronization Failure' }, { status: 500 });
    }
}
