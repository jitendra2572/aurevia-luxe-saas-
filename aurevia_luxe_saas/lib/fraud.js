// Aurevia Luxe: Fraud Detection Logic (Shared Service)
// Located at: aurevia_luxe_saas/lib/fraud.js

import db from './db';

/**
 * Calculates current user risk score based on multiple vectors.
 * Returns score (0 - 100)
 */
export async function calculateRiskScore(userContext) {
  const { userId, ipAddress, deviceId, orderAmount, paymentMethod } = userContext;
  let score = 0;

  // 1. Blacklist Check (Binary Fail) ---------------------------------
  const [blacklist] = await db.query(
    "SELECT COUNT(*) as count FROM blacklist WHERE (type = 'DEVICE_ID' AND value = ?) OR (type = 'IP' AND value = ?)",
    [deviceId, ipAddress]
  );
  if (blacklist[0].count > 0) return 100; // Instant Block

  // 2. Multi-Account Detection ---------------------------------------
  const [multiAccounts] = await db.query(
    "SELECT COUNT(DISTINCT user_id) as u_count FROM orders WHERE device_fingerprint = ? AND created_at > NOW() - INTERVAL 30 DAY",
    [deviceId]
  );
  if (multiAccounts[0].u_count > 2) score += 40; // > 2 accounts on same device

  // 3. High Return Rate Velocity -------------------------------------
  if (userId) {
    const [returns] = await db.query(
      "SELECT COUNT(*) as total, SUM(CASE WHEN status = 'returned' THEN 1 ELSE 0 END) as returned FROM orders WHERE user_id = ?",
      [userId]
    );
    if (returns[0].total > 5) {
      const returnRate = (returns[0].returned / returns[0].total) * 100;
      if (returnRate > 40) score += 30; // High return behavior
    }
  }

  // 4. Payment Context -----------------------------------------------
  if (paymentMethod === 'COD' && orderAmount > 10000) score += 20; // High value COD is risky
  
  // 5. New User Behavior ---------------------------------------------
  const [userAge] = await db.query(
    "SELECT created_at FROM users WHERE id = ?",
    [userId]
  );
  if (userAge[0] && (new Date() - new Date(userAge[0].created_at)) < (1000 * 60 * 60 * 24 * 7)) {
    if (orderAmount > 5000) score += 15; // New user placing large order
  }

  return Math.min(score, 100);
}

/**
 * High-level risk classification
 */
export const getRiskTier = (score) => {
  if (score >= 70) return 'HIGH_RISK';
  if (score >= 40) return 'MEDIUM_RISK';
  return 'LOW_RISK';
}

/**
 * Logs a potential fraudulent activity
 */
export async function logFraudAttempt(userId, eventType, score, details) {
  await db.query(
    "INSERT INTO fraud_logs (user_id, event_type, risk_score, details) VALUES (?, ?, ?, ?)",
    [userId, eventType, score, JSON.stringify(details)]
  );
}
