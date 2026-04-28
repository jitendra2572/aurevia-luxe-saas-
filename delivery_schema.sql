-- Aurevia Luxe Delivery & Logistics Schema Extension
USE aurevia_luxe;

-- 1. Extend Users Role for Delivery Boys
ALTER TABLE users MODIFY COLUMN role ENUM('user', 'admin', 'seller', 'delivery_partner') DEFAULT 'user';

-- 2. Delivery Partners Profile Table
CREATE TABLE IF NOT EXISTS delivery_partners (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    vehicle_type ENUM('bike', 'scooter', 'van', 'truck', 'cycle') DEFAULT 'bike',
    vehicle_number VARCHAR(50),
    license_number VARCHAR(100),
    is_available BOOLEAN DEFAULT TRUE,
    current_lat DECIMAL(10, 8),
    current_lng DECIMAL(11, 8),
    last_location_update TIMESTAMP NULL,
    status ENUM('active', 'inactive', 'on_duty', 'off_duty') DEFAULT 'off_duty',
    rating DECIMAL(2,1) DEFAULT 5.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 3. Deliveries Assignment Table
CREATE TABLE IF NOT EXISTS deliveries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seller_order_id INT NOT NULL,
    delivery_partner_id INT DEFAULT NULL,
    status ENUM('pending', 'assigned', 'picked', 'in_transit', 'out_for_delivery', 'delivered', 'failed', 'returned') DEFAULT 'pending',
    otp_code VARCHAR(6),
    pickup_time TIMESTAMP NULL,
    delivery_time TIMESTAMP NULL,
    failure_reason TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (seller_order_id) REFERENCES seller_orders(id) ON DELETE CASCADE,
    FOREIGN KEY (delivery_partner_id) REFERENCES delivery_partners(id) ON DELETE SET NULL
);

-- 4. Extend Order Tracking (To link explicitly with delivery updates)
ALTER TABLE order_tracking ADD COLUMN delivery_id INT DEFAULT NULL;
ALTER TABLE order_tracking ADD COLUMN updated_by_role ENUM('admin', 'seller', 'delivery_partner', 'system') DEFAULT 'system';
ALTER TABLE order_tracking ADD FOREIGN KEY (delivery_id) REFERENCES deliveries(id) ON DELETE SET NULL;

-- 5. Delivery Performance & Earnings Table (Optional but professional)
CREATE TABLE IF NOT EXISTS delivery_earnings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    delivery_partner_id INT NOT NULL,
    delivery_id INT NOT NULL,
    base_fee DECIMAL(10, 2) NOT NULL,
    bonus DECIMAL(10, 2) DEFAULT 0.00,
    total_earned DECIMAL(10, 2) AS (base_fee + bonus) STORED,
    payout_status ENUM('pending', 'paid') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (delivery_partner_id) REFERENCES delivery_partners(id) ON DELETE CASCADE,
    FOREIGN KEY (delivery_id) REFERENCES deliveries(id) ON DELETE CASCADE
);
