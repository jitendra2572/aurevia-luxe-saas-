const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config({ path: '.env.local' });

const dbConfig = {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'aurevia_luxe',
};

async function query(sql, params) {
    const connection = await mysql.createConnection(dbConfig);
    try {
        const [rows] = await connection.execute(sql, params);
        return rows;
    } finally {
        await connection.end();
    }
}

async function seed() {
    try {
        console.log('Seeding Sample Luxury Products...');

        // 1. Ensure Categories exist
        const categories = await query('SELECT id, slug FROM categories');
        const catMap = {};
        categories.forEach(c => catMap[c.slug] = c.id);

        if (!catMap['jewelry'] || !catMap['wear']) {
             await query("INSERT IGNORE INTO categories (name, slug) VALUES ('Jewelry', 'jewelry'), ('Wear', 'wear')");
             const updatedCats = await query('SELECT id, slug FROM categories');
             updatedCats.forEach(c => catMap[c.slug] = c.id);
        }

        // 2. Check if products already exist
        const productCount = await query('SELECT COUNT(*) as count FROM products');
        if (productCount[0].count > 0) {
            console.log('Products already exist, skipping seed.');
            process.exit(0);
        }

        // 3. Seed Products
        const sampleProducts = [
            {
                name: "The Aurevia Crown Ring",
                description: "Handcrafted 18K solid gold ring set with a 2-carat ethically sourced diamond. A symbol of eternal elegance and supreme craftsmanship.",
                price: 12500.00,
                category_id: catMap['jewelry'],
                image_url: "https://images.unsplash.com/photo-1605100804763-247f67b3f41e?auto=format&fit=crop&q=80&w=1000",
                stock: 5,
                material: "18K Yellow Gold",
                is_featured: true
            },
            {
                name: "Midnight Silk Gala Gown",
                description: "Transcendent midnight blue silk gown, tailored to perfection. Featuring a hand-stitched hem and invisible corset structure.",
                price: 4800.00,
                category_id: catMap['wear'],
                image_url: "https://images.unsplash.com/photo-1539109132382-381bb3f1c2b3?auto=format&fit=crop&q=80&w=1000",
                stock: 3,
                material: "Italian Pure Silk",
                is_featured: true
            },
            {
                name: "Emerald Serenity Pendant",
                description: "A deep green Zambian emerald suspended from a platinum chain. Capturing the essence of nature's most vibrant treasures.",
                price: 8900.00,
                category_id: catMap['jewelry'],
                image_url: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1000",
                stock: 2,
                material: "Platinum & Emerald",
                is_featured: false
            },
            {
                name: "Ivory Cashmere Pavilion Coat",
                description: "The ultimate expression of warmth and sophistication. Double-faced cashmere in a timeless ivory hue.",
                price: 3200.00,
                category_id: catMap['wear'],
                image_url: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1000",
                stock: 7,
                material: "Mongolian Cashmere",
                is_featured: false
            }
        ];

        for (const p of sampleProducts) {
            const result = await query(
                'INSERT INTO products (name, description, price, category_id, image_url, stock, material, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                [p.name, p.description, p.price, p.category_id, p.image_url, p.stock, p.material, p.is_featured]
            );
            
            const productId = result.insertId;

            // Seed Variants for each product
            if (p.category_id === catMap['wear']) {
                await query('INSERT INTO product_variants (product_id, variant_name, variant_value, stock) VALUES (?, ?, ?, ?), (?, ?, ?, ?), (?, ?, ?, ?)', 
                    [productId, 'Size', 'Small', 2, productId, 'Size', 'Medium', 3, productId, 'Size', 'Large', 2]);
            } else {
                await query('INSERT INTO product_variants (product_id, variant_name, variant_value, stock) VALUES (?, ?, ?, ?), (?, ?, ?, ?)', 
                    [productId, 'Size', 'Standard', 5, productId, 'Material', p.material, 5]);
            }
        }

        console.log('Seeding Complete.');
        process.exit(0);

    } catch (error) {
        console.error('Seeding Failed:', error);
        process.exit(1);
    }
}

seed();
