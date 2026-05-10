# Direct Roots: Database Schema Documentation

This document outlines the target relational schema for Direct Roots (PostgreSQL).

## Entity Relationship Summary

### 1. Core Identity
- **users**
  - `id`: UUID (PK)
  - `email`: VARCHAR(255) (Unique)
  - `password_hash`: TEXT
  - `full_name`: VARCHAR(100)
  - `role`: ENUM ('CUSTOMER', 'FARMER', 'ADMIN')
  - `created_at`: TIMESTAMP

- **farmer_profiles**
  - `id`: UUID (PK)
  - `user_id`: UUID (FK -> users.id)
  - `farm_name`: VARCHAR(200)
  - `description`: TEXT
  - `location`: GEOGRAPHY(POINT) -- PostGIS for spatial queries
  - `delivery_radius_km`: INTEGER
  - `is_verified`: BOOLEAN (Default: FALSE)
  - `verification_status`: ENUM ('PENDING', 'APPROVED', 'REJECTED')
  - `support_tier`: ENUM ('BRONZE', 'SILVER', 'GOLD')

### 2. Marketplace
- **products**
  - `id`: UUID (PK)
  - `farmer_id`: UUID (FK -> farmer_profiles.id)
  - `name`: VARCHAR(200)
  - `category`: VARCHAR(50)
  - `price_per_unit`: DECIMAL(10, 2)
  - `unit`: VARCHAR(20) (e.g., 'kg', 'box', 'liter')
  - `stock_quantity`: DECIMAL(10, 2)
  - `is_organic`: BOOLEAN
  - `image_url`: TEXT
  - `created_at`: TIMESTAMP

- **reviews**
  - `id`: UUID (PK)
  - `product_id`: UUID (FK -> products.id)
  - `customer_id`: UUID (FK -> users.id)
  - `rating`: INTEGER (1-5)
  - `comment`: TEXT
  - `created_at`: TIMESTAMP

### 3. Transactions & Logistics
- **orders**
  - `id`: UUID (PK)
  - `customer_id`: UUID (FK -> users.id)
  - `total_amount`: DECIMAL(12, 2)
  - `status`: ENUM ('PENDING', 'PAID', 'PREPARING', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED')
  - `support_fee`: DECIMAL(10, 2)
  - `delivery_address`: TEXT
  - `created_at`: TIMESTAMP

- **order_items**
  - `id`: UUID (PK)
  - `order_id`: UUID (FK -> orders.id)
  - `product_id`: UUID (FK -> products.id)
  - `quantity`: DECIMAL(10, 2)
  - `price_at_time`: DECIMAL(10, 2)

- **payments**
  - `id`: UUID (PK)
  - `order_id`: UUID (FK -> orders.id)
  - `razorpay_order_id`: VARCHAR(100) (Unique)
  - `razorpay_payment_id`: VARCHAR(100)
  - `razorpay_signature`: TEXT
  - `amount`: DECIMAL(12, 2)
  - `currency`: VARCHAR(3) (Default: 'INR')
  - `status`: VARCHAR(50)
  - `created_at`: TIMESTAMP

### 4. Sustainability & Social
- **support_ledger**
  - `id`: UUID (PK)
  - `order_id`: UUID (FK -> orders.id)
  - `amount`: DECIMAL(10, 2)
  - `purpose`: VARCHAR(255) (e.g., 'Disaster Relief Fund')
  - `transaction_type`: ENUM ('CREDIT', 'DEBIT')
  - `processed_at`: TIMESTAMP

- **waste_listings**
  - `id`: UUID (PK)
  - `farmer_id`: UUID (FK -> farmer_profiles.id)
  - `material_type`: VARCHAR(50)
  - `quantity`: VARCHAR(50)
  - `is_available`: BOOLEAN

## Indexing Strategy
1. **Geometric Index**: `CREATE INDEX idx_farmer_location ON farmer_profiles USING GIST (location);`
2. **Product Search**: `CREATE INDEX idx_product_category ON products (category);`
3. **Order Lookups**: `CREATE INDEX idx_order_customer ON orders (customer_id);`
4. **Verified Products**: `CREATE INDEX idx_farmer_verified ON farmer_profiles (is_verified) WHERE is_verified = TRUE;`
