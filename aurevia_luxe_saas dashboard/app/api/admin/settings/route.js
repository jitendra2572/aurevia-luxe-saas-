import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const settings = await query('SELECT * FROM site_settings LIMIT 1');
    return NextResponse.json(settings[0] || {});
  } catch (error) {
    console.error('SETTINGS_FETCH_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const body = await req.json();
    const { site_name, contact_email, contact_phone, address, currency } = body;
    
    // Check if settings exist
    const existing = await query('SELECT id FROM site_settings LIMIT 1');
    
    if (existing.length > 0) {
      await query(
        'UPDATE site_settings SET site_name = ?, contact_email = ?, contact_phone = ?, address = ?, currency = ? WHERE id = ?',
        [site_name, contact_email, contact_phone, address, currency, existing[0].id]
      );
    } else {
      await query(
        'INSERT INTO site_settings (site_name, contact_email, contact_phone, address, currency) VALUES (?, ?, ?, ?, ?)',
        [site_name, contact_email, contact_phone, address, currency]
      );
    }

    return NextResponse.json({ message: 'Settings updated successfully' });
  } catch (error) {
    console.error('SETTINGS_UPDATE_ERROR:', error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
