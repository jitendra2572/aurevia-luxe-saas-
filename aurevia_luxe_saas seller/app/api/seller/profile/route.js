import { query } from '@/lib/db';
import { getAuthUser } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const sellerRows = await query(`
      SELECT s.*, u.email, u.name as user_name, u.avatar_url 
      FROM sellers s 
      JOIN users u ON s.user_id = u.id 
      WHERE s.id = ?
    `, [user.seller_id]);

    if (sellerRows.length === 0) {
      return NextResponse.json({ error: 'Seller profile not found' }, { status: 404 });
    }

    const seller = sellerRows[0];

    // Map DB columns to Frontend state names if needed, or keep consistent
    const mappedProfile = {
        id: seller.id,
        shop_name: seller.store_name,
        description: seller.store_description,
        logo_url: seller.store_logo,
        banner_url: seller.banner_url,
        gst_number: seller.tax_id,
        business_license: seller.business_license,
        bank_account_number: seller.bank_account_number,
        ifsc_code: seller.ifsc_code,
        bank_name: seller.bank_name,
        account_holder_name: seller.account_holder_name,
        commission_rate: seller.commission_rate,
        status: seller.status,
        user_name: seller.user_name,
        email: seller.email,
        avatar_url: seller.avatar_url,
        created_at: seller.created_at,
        aadhar_card_url: seller.aadhar_card_url,
        pan_card_url: seller.pan_card_url,
        bank_passbook_url: seller.bank_passbook_url,
        gst_certificate_url: seller.gst_certificate_url
    };

    return NextResponse.json(mappedProfile);
  } catch (error) {
    console.error('FETCH_SELLER_PROFILE_ERROR:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const user = getAuthUser(req);
    if (!user || user.role !== 'seller') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { 
      shop_name, 
      description, 
      logo_url, 
      banner_url, 
      gst_number, 
      bank_account_number, 
      ifsc_code, 
      bank_name, 
      account_holder_name,
      user_name,
      avatar_url,
      business_license,
      aadhar_card_url,
      pan_card_url,
      bank_passbook_url,
      gst_certificate_url
    } = body;

    // Update Seller Info
    await query(`
      UPDATE sellers SET 
        store_name = ?, 
        store_description = ?, 
        store_logo = ?, 
        banner_url = ?, 
        tax_id = ?, 
        bank_account_number = ?, 
        ifsc_code = ?, 
        bank_name = ?, 
        account_holder_name = ?,
        business_license = ?,
        aadhar_card_url = ?,
        pan_card_url = ?,
        bank_passbook_url = ?,
        gst_certificate_url = ?
      WHERE id = ? AND user_id = ?
    `, [
      shop_name, 
      description, 
      logo_url, 
      banner_url, 
      gst_number, 
      bank_account_number, 
      ifsc_code, 
      bank_name, 
      account_holder_name,
      business_license,
      aadhar_card_url,
      pan_card_url,
      bank_passbook_url,
      gst_certificate_url,
      user.seller_id,
      user.id
    ]);

    // Update User Info
    await query('UPDATE users SET name = ?, avatar_url = ? WHERE id = ?', [user_name, avatar_url, user.id]);

    return NextResponse.json({ message: 'Boutique protocol synchronized' });
  } catch (error) {
    console.error('UPDATE_SELLER_PROFILE_ERROR:', error);
    return NextResponse.json({ error: 'Internal Synchronization Failure' }, { status: 500 });
  }
}
