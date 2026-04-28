const mysql = require('mysql2/promise');

async function migrate() {
    const config = {
        host: '127.0.0.1',
        user: 'root',
        password: '',
    };

    try {
        const oldDb = await mysql.createConnection({ ...config, database: 'aurevia_luxe' });
        const newDb = await mysql.createConnection({ ...config, database: 'aurevia_luxe_v2' });

        console.log('--- SYNCING CATEGORIES ---');
        const [categories] = await oldDb.query('SELECT * FROM categories');
        for (const cat of categories) {
             await newDb.query(
                'INSERT INTO categories (id, name, description, image_url) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE name = ?',
                [cat.id, cat.name, cat.description, cat.image_url, cat.name]
             );
        }

        console.log('--- SYNCING PRODUCTS ---');
        // Get all products from old DB
        const [products] = await oldDb.query('SELECT * FROM products');
        
        for (const p of products) {
            // Check if seller exists in v2, otherwise map to default seller 2
            const [seller] = await newDb.query('SELECT id FROM sellers WHERE id = ?', [p.seller_id]);
            const sellerId = seller.length > 0 ? p.seller_id : 2;

            await newDb.query(`
                INSERT INTO products (
                    id, name, description, price, category_id, main_image, stock, 
                    is_featured, seller_id, is_active, discount_price
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE name = ?`, 
                [
                    p.id, p.name, p.description, p.price, p.category_id, p.image_url, p.stock || 100,
                    p.is_featured, sellerId, p.is_active, p.discount_price,
                    p.name
                ]
            );
        }

        console.log('--- MIGRATION COMPLETE: ' + products.length + ' PRODUCTS SYNCED TO V2 ---');
        process.exit(0);
    } catch (error) {
        console.error('MIGRATION_ERROR:', error);
        process.exit(1);
    }
}

migrate();
