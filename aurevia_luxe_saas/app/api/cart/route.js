import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
    try {
        const user = getAuthUser(req);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const cartItems = await query(`
            SELECT c.*, p.name, p.price, p.image_url, p.category_id, v.variant_name, v.variant_value 
            FROM cart c 
            JOIN products p ON c.product_id = p.id 
            LEFT JOIN product_variants v ON c.variant_id = v.id 
            WHERE c.user_id = ?`, [user.id]);

        return NextResponse.json(cartItems);

    } catch (error) {
        console.error('Cart API GET Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const user = getAuthUser(req);
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { product_id, variant_id, quantity } = await req.json();

        // Check if exists
        const existingRow = await query('SELECT * FROM cart WHERE user_id = ? AND product_id = ? AND (variant_id = ? OR (variant_id IS NULL AND ? IS NULL))', 
            [user.id, product_id, variant_id, variant_id]);

        if (existingRow.length > 0) {
            await query('UPDATE cart SET quantity = quantity + ? WHERE id = ?', [quantity || 1, existingRow[0].id]);
        } else {
            await query('INSERT INTO cart (user_id, product_id, variant_id, quantity) VALUES (?, ?, ?, ?)', 
                [user.id, product_id, variant_id, quantity || 1]);
        }

        return NextResponse.json({ message: 'Added to cart' });

    } catch (error) {
        console.error('Cart API POST Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(req) {
    try {
        const user = getAuthUser(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id, quantity } = await req.json();
        if (quantity < 1) {
            await query('DELETE FROM cart WHERE id = ? AND user_id = ?', [id, user.id]);
        } else {
            await query('UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?', [quantity, id, user.id]);
        }
        return NextResponse.json({ message: 'Cart updated' });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function DELETE(req) {
    try {
        const user = getAuthUser(req);
        if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

        const { id } = await req.json();
        await query('DELETE FROM cart WHERE id = ? AND user_id = ?', [id, user.id]);
        return NextResponse.json({ message: 'Item removed' });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
