-- AUREVIA LUXE MASTER V2 SCHEMA (CONSOLIDATED)
-- Optimized for phpMyAdmin / XAMPP One-Click Import
-- Includes: Multi-Vendor, Fraud Control, Delivery, and Seed Accounts

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- 1. DATABASE INITIALIZATION
CREATE DATABASE IF NOT EXISTS aurevia_luxe_v2;
USE aurevia_luxe_v2;

-- 2. USERS & AUTHENTICATION
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(20) UNIQUE NOT NULL, 
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(15) UNIQUE NOT NULL,
    role ENUM('user', 'seller', 'admin', 'delivery_partner', 'fraud_officer') DEFAULT 'user',
    status ENUM('active', 'suspended', 'blacklisted', 'pending_otp') DEFAULT 'active',
    avatar_url TEXT,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. SELLER PROFILES
CREATE TABLE IF NOT EXISTS sellers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE NOT NULL,
    store_name VARCHAR(100) NOT NULL,
    store_description TEXT,
    store_logo TEXT,
    business_license VARCHAR(100),
    tax_id VARCHAR(50),
    commission_rate DECIMAL(5,2) DEFAULT 10.00,
    wallet_balance DECIMAL(15,2) DEFAULT 0.00,
    status ENUM('pending', 'verified', 'suspended', 'rejected') DEFAULT 'pending',
    rating DECIMAL(3,2) DEFAULT 5.00,
    penalty_points INT DEFAULT 0,
    payout_method VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    parent_id INT DEFAULT NULL,
    image_url TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 5. PRODUCTS
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    category_id INT,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    price DECIMAL(15,2) NOT NULL,
    discount_price DECIMAL(15,2),
    sku VARCHAR(50) UNIQUE NOT NULL,
    stock_quantity INT DEFAULT 0,
    status ENUM('PENDING', 'ACTIVE', 'OUT_OF_STOCK', 'PREORDER', 'DELETED') DEFAULT 'PENDING',
    is_approved BOOLEAN DEFAULT FALSE,
    main_image TEXT,
    attributes JSON,
    avg_rating DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 6. ORDERS
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_id VARCHAR(25) UNIQUE NOT NULL,
    total_amount DECIMAL(15,2) NOT NULL,
    shipping_address TEXT NOT NULL,
    payment_method ENUM('COD', 'ONLINE', 'WALLET') NOT NULL,
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    order_status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned') DEFAULT 'pending',
    risk_score INT DEFAULT 0,
    device_fingerprint VARCHAR(255),
    ip_address VARCHAR(45),
    coupon_code VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 7. ORDER ITEMS (Multi-vendor support)
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    seller_id INT NOT NULL,
    quantity INT NOT NULL,
    price_at_purchase DECIMAL(15,2) NOT NULL,
    item_status ENUM('pending', 'packed', 'shipped', 'delivered', 'returned', 'refund_requested') DEFAULT 'pending',
    seller_payout_status ENUM('pending', 'eligible', 'processed', 'held') DEFAULT 'pending',
    earliest_payout_date TIMESTAMP NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (seller_id) REFERENCES sellers(id)
);

-- 8. RETURNS & REFUNDS
CREATE TABLE IF NOT EXISTS returns (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_item_id INT UNIQUE NOT NULL,
    reason_type ENUM('SELLER_FAULT', 'CUSTOMER_MIND_CHANGE', 'DAMAGED', 'WRONG_ITEM') NOT NULL,
    reason_description TEXT,
    evidence_images JSON,
    status ENUM('requested', 'approved', 'item_picked', 'inspected', 'refunded', 'rejected') DEFAULT 'requested',
    refund_amount DECIMAL(15,2),
    refund_method ENUM('WALLET', 'BANK') DEFAULT 'WALLET',
    fraud_risk_level INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_item_id) REFERENCES order_items(id) ON DELETE CASCADE
);

-- 9. FRAUD Logs & BLACKLIST
CREATE TABLE IF NOT EXISTS fraud_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    event_type ENUM('order_spike', 'multiple_accounts', 'high_return_rate', 'suspicious_ip', 'login_fail') NOT NULL,
    risk_score INT NOT NULL,
    details JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS blacklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('DEVICE_ID', 'IP', 'MOBILE', 'ADDRESS') NOT NULL,
    value VARCHAR(255) NOT NULL,
    reason TEXT,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. DELIVERY & LOGISTICS
CREATE TABLE IF NOT EXISTS shipments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    tracking_id VARCHAR(100),
    carrier_name VARCHAR(50) DEFAULT 'Self-Managed',
    shipping_status VARCHAR(50),
    estimated_delivery TIMESTAMP NULL,
    actual_delivery TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
);

-- 11. SEED DATA INJECTION
-- Note: Passwords are 'password123'
INSERT IGNORE INTO users (user_id, full_name, email, password_hash, phone, role, status)
VALUES 
('ALX-AD-001', 'System Admin', 'admin@aurevia.luxe', '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.', '0000000000', 'admin', 'active'),
('ALX-SL-001', 'Master Artisan', 'seller@aurevia.luxe', '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.', '1111111111', 'seller', 'active');

-- Associate with Seller profile
INSERT IGNORE INTO sellers (user_id, store_name, store_description, status, commission_rate)
SELECT id, 'Aurevia Boutique', 'Fine jewelry and artisanal craftsmanship.', 'verified', 10.00 
FROM users WHERE email = 'seller@aurevia.luxe';

-- Default Categories
INSERT IGNORE INTO categories (name, slug)
VALUES 
('Handcrafted Jewelry', 'jewelry'),
('Timepieces', 'watches'),
('Luxury Accessories', 'accessories'),
('Designer Apparel', 'apparel');

COMMIT;
