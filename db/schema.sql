-- Raithe-Raju Database Schema (PostgreSQL)
-- Designed for Scalability & Future Modules

-- Extensions for geolocation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) NOT NULL DEFAULT 'CUSTOMER', -- ADMIN, FARMER, CUSTOMER
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Farmer Profiles
-- Separated from users to keep user table slim and profile detailed
CREATE TABLE farmer_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    farm_name VARCHAR(255),
    verification_status VARCHAR(20) DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
    location_lat DECIMAL(9,6),
    location_lng DECIMAL(9,6),
    delivery_radius_km INT DEFAULT 10,
    upi_id VARCHAR(100),
    farm_description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Product Categories
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    icon VARCHAR(50)
);

-- 4. Products
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    farmer_id UUID REFERENCES users(id) ON DELETE CASCADE,
    category_id INT REFERENCES categories(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    base_price DECIMAL(10,2) NOT NULL, -- Farmer's set price
    support_fee DECIMAL(10,2) DEFAULT 2.00, -- Future-proof: specific support fee per item
    quantity_available DECIMAL(10,2) NOT NULL,
    unit VARCHAR(20) NOT NULL, -- kg, bundle, liter, etc.
    image_url TEXT,
    is_organic BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES users(id),
    total_amount DECIMAL(10,2) NOT NULL,
    platform_fee_total DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'PLACED', -- PLACED, PAID, DELIVERED, CANCELLED
    shipping_address TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Order Items (Snapshot of price at purchase)
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity DECIMAL(10,2) NOT NULL,
    price_at_purchase DECIMAL(10,2) NOT NULL,
    support_fee_at_purchase DECIMAL(10,2) NOT NULL
);

-- 7. Support Ledger (Transparency for Profit-Sharing)
CREATE TABLE support_ledger (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id),
    farmer_id UUID REFERENCES users(id),
    amount DECIMAL(10,2) NOT NULL,
    type VARCHAR(20) NOT NULL, -- CREDIT (from sale), DEBIT (verified loss compensation)
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Initial Categories
INSERT INTO categories (name) VALUES 
('Vegetables'), ('Fruits'), ('Grains'), ('Dairy'), ('Flowers'), ('Pulses'), ('Eco-friendly'), ('Waste Management');
