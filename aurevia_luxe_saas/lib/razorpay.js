import Razorpay from 'razorpay';
import crypto from 'crypto';

/**
 * Aurevia Luxe: Razorpay Service Integration
 * This module handles payment verification and signature validation.
 */

// Placeholder for your Razorpay Keys
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder',
});

/**
 * Verifies the integrity of a Razorpay payment signature.
 */
export function verifySignature(orderId, paymentId, signature) {
  const secret = process.env.RAZORPAY_KEY_SECRET || 'rzp_secret_placeholder';
  const text = orderId + "|" + paymentId;
  const generated_signature = crypto
    .createHmac("sha256", secret)
    .update(text)
    .digest("hex");

  return generated_signature === signature;
}

/**
 * Creates a Razorpay Order (Server-Side)
 */
export async function createRPOrder(amount, receipt) {
  const options = {
    amount: amount * 100, // Amount in paise
    currency: "INR",
    receipt: receipt,
  };
  try {
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    console.error("RAZORPAY_ORDER_CREATE_ERROR:", error);
    throw error;
  }
}
