-- ==========================================================
-- AUREVIA LUXE - FINAL CONSOLIDATED SCHEMA (MASTER V3)
-- Optimized for: XAMPP / MySQL / phpMyAdmin 
-- Features: Multi-Vendor, Fraud Detection, Delivery Logistics,
--           Jewelry & Couture Specifics, and Seed Data.
-- Created At: 2026-04-02
-- ==========================================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+05:30";

-- 1. DATABASE INITIALIZATION
CREATE DATABASE IF NOT EXISTS aurevia_luxe_v2;
USE aurevia_luxe_v2;

-- 2. USERS & AUTHENTICATION
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) UNIQUE NULL, -- Support for legacy ID formats
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NULL,
    role ENUM('user', 'admin', 'seller', 'delivery_partner', 'fraud_officer') DEFAULT 'user',
    status ENUM('active', 'suspended', 'blacklisted', 'pending_otp') DEFAULT 'active',
    avatar_url VARCHAR(2083) NULL,
    address TEXT NULL,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3. OTP STORAGE
CREATE TABLE IF NOT EXISTS otps (
    email VARCHAR(255) PRIMARY KEY,
    otp VARCHAR(6) NOT NULL,
    expiry DATETIME NOT NULL,
    type ENUM('signup', 'reset', 'login') DEFAULT 'signup'
);

-- 4. SELLER PROFILES (BOUTIQUES)
CREATE TABLE IF NOT EXISTS sellers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE NOT NULL,
    store_name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    store_description TEXT NULL,
    store_logo VARCHAR(2083) NULL,
    banner_url VARCHAR(2083) NULL,
    gst_number VARCHAR(50) NULL,
    bank_account_number VARCHAR(50) NULL,
    ifsc_code VARCHAR(20) NULL,
    bank_name VARCHAR(100) NULL,
    account_holder_name VARCHAR(255) NULL,
    status ENUM('pending', 'verified', 'suspended', 'rejected') DEFAULT 'pending',
    is_verified BOOLEAN DEFAULT FALSE,
    commission_rate DECIMAL(5, 2) DEFAULT 10.00,
    wallet_balance DECIMAL(15, 2) DEFAULT 0.00,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    penalty_points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. DELIVERY PARTNER PROFILES
CREATE TABLE IF NOT EXISTS delivery_partners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE NOT NULL,
    vehicle_type ENUM('bike', 'scooter', 'van', 'truck', 'cycle') DEFAULT 'bike',
    vehicle_number VARCHAR(50) NULL,
    license_number VARCHAR(100) NULL,
    is_available BOOLEAN DEFAULT TRUE,
    current_lat DECIMAL(10, 8) NULL,
    current_lng DECIMAL(11, 8) NULL,
    status ENUM('active', 'inactive', 'on_duty', 'off_duty') DEFAULT 'off_duty',
    rating DECIMAL(2, 1) DEFAULT 5.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 6. CATEGORIES (NESTED SUPPORT)
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    parent_id INT DEFAULT NULL,
    description TEXT NULL,
    image_url VARCHAR(2083) NULL,
    is_featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 7. COLLECTIONS (BOUTIQUE LINES)
CREATE TABLE IF NOT EXISTS collections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NULL,
    image_url VARCHAR(2083) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. PRODUCTS
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    category_id INT NULL,
    collection_id INT NULL,
    sku VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NULL,
    price DECIMAL(15, 2) NOT NULL,
    discount_price DECIMAL(15, 2) NULL,
    stock_quantity INT DEFAULT 0,
    main_image TEXT NULL, -- Large URL Support
    attributes JSON NULL, -- For dynamic specs like "Metal Type", "Carat"
    is_featured BOOLEAN DEFAULT FALSE,
    is_best_seller BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    is_approved BOOLEAN DEFAULT FALSE,
    status ENUM('PENDING', 'ACTIVE', 'OUT_OF_STOCK', 'PREORDER', 'DELETED') DEFAULT 'PENDING',
    avg_rating DECIMAL(3, 2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (collection_id) REFERENCES collections(id) ON DELETE SET NULL
);

-- 9. PRODUCT GALLERY
CREATE TABLE IF NOT EXISTS product_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    image_url VARCHAR(2083) NOT NULL,
    alt_text VARCHAR(255) NULL,
    is_main BOOLEAN DEFAULT FALSE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- 10. PRODUCT VARIANTS
CREATE TABLE IF NOT EXISTS product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    variant_name VARCHAR(100) NOT NULL, -- e.g. 'Size', 'Metal'
    variant_value VARCHAR(100) NOT NULL, -- e.g. 'Gold', 'Silver', 'XL'
    stock INT DEFAULT 0,
    price_adjustment DECIMAL(10, 2) DEFAULT 0.00,
    sku_extension VARCHAR(20) NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- 11. COUPONS
CREATE TABLE IF NOT EXISTS coupons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_type ENUM('percentage', 'fixed') DEFAULT 'percentage',
    discount_value DECIMAL(10, 2) NOT NULL,
    min_purchase DECIMAL(10, 2) DEFAULT 0.00,
    expiry_date DATE NULL,
    usage_limit INT NULL,
    used_count INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. MASTER ORDERS
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    order_id VARCHAR(50) UNIQUE NOT NULL, -- Custom Order Number
    total_amount DECIMAL(15, 2) NOT NULL,
    shipping_cost DECIMAL(10, 2) DEFAULT 0.00,
    tax_amount DECIMAL(10, 2) DEFAULT 0.00,
    final_amount DECIMAL(15, 2) NOT NULL,
    shipping_address TEXT NOT NULL,
    phone VARCHAR(20) NULL,
    payment_method ENUM('COD', 'ONLINE', 'WALLET') DEFAULT 'ONLINE',
    payment_status ENUM('pending', 'paid', 'failed', 'refunded') DEFAULT 'pending',
    order_status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned') DEFAULT 'pending',
    risk_score INT DEFAULT 0,
    device_fingerprint VARCHAR(255) NULL,
    ip_address VARCHAR(45) NULL,
    coupon_code VARCHAR(50) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 13. SELLER SPECIFIC ORDERS (SPLIT ORDERS)
CREATE TABLE IF NOT EXISTS seller_orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    seller_id INT NOT NULL,
    total_amount DECIMAL(15, 2) NOT NULL,
    commission_amount DECIMAL(15, 2) NOT NULL,
    seller_earnings DECIMAL(15, 2) NOT NULL,
    status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled', 'returned') DEFAULT 'pending',
    tracking_number VARCHAR(100) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE
);

-- 14. ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    seller_order_id INT NULL,
    product_id INT NOT NULL,
    seller_id INT NOT NULL,
    variant_id INT NULL,
    quantity INT NOT NULL,
    price_at_purchase DECIMAL(15, 2) NOT NULL,
    item_status ENUM('pending', 'packed', 'shipped', 'delivered', 'returned', 'refund_requested') DEFAULT 'pending',
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE SET NULL,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (seller_id) REFERENCES sellers(id),
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE SET NULL
);

-- 15. DELIVERIES (FOR DELIVERY PARTNER APP)
CREATE TABLE IF NOT EXISTS deliveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_order_id INT NOT NULL,
    delivery_partner_id INT NULL,
    status ENUM('pending', 'assigned', 'picked', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned') DEFAULT 'pending',
    otp_code VARCHAR(6) NULL,
    pickup_time TIMESTAMP NULL,
    delivery_time TIMESTAMP NULL,
    failure_reason TEXT NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
    FOREIGN KEY (delivery_partner_id) REFERENCES delivery_partners(id) ON DELETE SET NULL
);

-- 16. PAYOUTS (WITHDRAWALS)
CREATE TABLE IF NOT EXISTS payouts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    amount DECIMAL(15, 2) NOT NULL,
    status ENUM('pending', 'approved', 'rejected', 'paid') DEFAULT 'pending',
    transaction_id VARCHAR(255) NULL,
    admin_note TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE
);

-- 17. FRAUD LOGS
CREATE TABLE IF NOT EXISTS fraud_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    event_type ENUM('order_spike', 'multiple_accounts', 'high_return_rate', 'suspicious_ip', 'login_fail') NOT NULL,
    risk_score INT NOT NULL,
    details JSON NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 18. BLACKLIST
CREATE TABLE IF NOT EXISTS blacklist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('DEVICE_ID', 'IP', 'MOBILE', 'ADDRESS') NOT NULL,
    value VARCHAR(255) NOT NULL,
    reason TEXT NULL,
    expires_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 19. REVIEWS & RATINGS
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    rating TINYINT CHECK (rating BETWEEN 1 AND 5),
    comment TEXT NULL,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- 20. CART & WISHLIST
CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    variant_id INT NULL,
    quantity INT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS wishlist (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    product_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- 21. SITE SETTINGS & CONTENT
CREATE TABLE IF NOT EXISTS site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    site_name VARCHAR(255) DEFAULT 'Aurevia Luxe',
    site_logo VARCHAR(2083) NULL,
    contact_email VARCHAR(255) NULL,
    address TEXT NULL,
    social_links JSON NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS hero_slides (
    id INT AUTO_INCREMENT PRIMARY KEY,
    image_url VARCHAR(2083) NOT NULL,
    title VARCHAR(255) NULL,
    subtitle TEXT NULL,
    button_text VARCHAR(50) NULL,
    button_link VARCHAR(255) NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS milestones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    year VARCHAR(10) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 22. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    type VARCHAR(50) DEFAULT 'general',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS seller_notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_id INT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_id) REFERENCES sellers(id) ON DELETE CASCADE
);

-- 23. ORDER TRACKING LOGS
CREATE TABLE IF NOT EXISTS order_tracking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    delivery_id INT NULL,
    status VARCHAR(50) NOT NULL,
    description TEXT NULL,
    location VARCHAR(255) NULL,
    updated_by_role ENUM('admin', 'seller', 'delivery_partner', 'system') DEFAULT 'system',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (delivery_id) REFERENCES deliveries(id) ON DELETE SET NULL
);

-- ==========================================================
-- 24. SEED DATA (INITIAL SETUP)
-- ==========================================================

-- Admin User (Password: password123)
-- Hash generated via bcrypt (you can replace with your own)
INSERT IGNORE INTO users (name, email, password, role, status)
VALUES ('System Administrator', 'admin@aurevia.luxe', '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.', 'admin', 'active');

-- Master Seller (Password: password123)
INSERT IGNORE INTO users (name, email, password, role, status)
VALUES ('Ganesh Artisan', 'ganesh@aurevia.luxe', '$2a$10$X8mSpxF7D9pL6tY0UqB8P.YtE1H6z7H8Q5Xh8jL9Ue5n5H7Q5Y5q.', 'seller', 'active');

-- Link Seller profile
INSERT IGNORE INTO sellers (user_id, store_name, slug, status, is_verified, commission_rate)
SELECT id, 'Ganesh Fine Jewelry', 'ganesh-jewelry', 'verified', 1, 15.00
FROM users WHERE email = 'ganesh@aurevia.luxe';

-- Default Categories
INSERT IGNORE INTO categories (name, slug, is_featured) VALUES 
('Fine Jewelry', 'jewelry', 1),
('Haute Couture', 'couture', 1),
('Luxury Timepieces', 'watches', 0),
('Artisanal Accessories', 'accessories', 0);

-- Milestone Seed
INSERT IGNORE INTO milestones (year, title, description) VALUES 
('2024', 'A Century of Luxury', 'Celebrating 100 years of defining elegance.');

-- Site Settings Seed
INSERT IGNORE INTO site_settings (site_name, contact_email) VALUES ('Aurevia Luxe', 'concierge@aurevia.luxe');

COMMIT;
