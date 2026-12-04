-- 📜 TasteNova Complete Production Database Schema
-- Target: Supabase PostgreSQL (Project ID: fyqzigoyubabxmzcxwgo)

-- Enable PostGIS & Geographic Extensions
CREATE EXTENSION IF NOT EXISTS earthdistance WITH SCHEMA public CASCADE;
CREATE EXTENSION IF NOT EXISTS cube WITH SCHEMA public CASCADE;

-- 1. USERS & PROFILES
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone_number TEXT UNIQUE,
    role TEXT CHECK (role IN ('customer', 'home_chef', 'admin')) DEFAULT 'customer',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. HOME KITCHENS & FSSAI STATUTORY METADATA
CREATE TABLE IF NOT EXISTS kitchens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    kitchen_name TEXT NOT NULL,
    kitchen_type VARCHAR(50) CHECK (kitchen_type IN ('home_chef', 'cloud_kitchen', 'restaurant')) DEFAULT 'home_chef',
    cuisines TEXT[] DEFAULT ARRAY['South Indian', 'North Indian', 'Biryani'],
    fssai_license_no VARCHAR(14) NOT NULL UNIQUE,
    fssai_doc_url TEXT,
    fostac_doc_url TEXT,
    fssai_valid_until DATE,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    address_text TEXT NOT NULL,
    pincode VARCHAR(10),
    is_active BOOLEAN DEFAULT true,
    max_radius_km DOUBLE PRECISION DEFAULT 9.0,
    supports_instant BOOLEAN DEFAULT true,
    supports_preorder BOOLEAN DEFAULT true,
    supports_bulk_party BOOLEAN DEFAULT false,
    rating NUMERIC(2,1) DEFAULT 4.9,
    weather_tags TEXT[] DEFAULT ARRAY['rainy_comfort', 'summer_cool'],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for Fast Geospatial Radius Queries
CREATE INDEX IF NOT EXISTS idx_kitchens_location ON kitchens USING btree (latitude, longitude);

-- 3. MENU ITEMS & PREP LEAD TIME BUFFERS
CREATE TABLE IF NOT EXISTS menu_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kitchen_id UUID REFERENCES kitchens(id) ON DELETE CASCADE,
    dish_name TEXT NOT NULL,
    description TEXT,
    price_inr NUMERIC(8,2) NOT NULL,
    is_veg BOOLEAN DEFAULT true,
    allergen_info TEXT,
    prep_lead_time_mins INT DEFAULT 60,
    photo_url TEXT,
    is_available BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. ORDERS & CANCELLATION METADATA
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES profiles(id),
    kitchen_id UUID REFERENCES kitchens(id),
    order_status TEXT CHECK (order_status IN ('pending', 'accepted', 'cooking', 'ready_for_pickup', 'out_for_delivery', 'delivered', 'cancelled')) DEFAULT 'pending',
    cancellation_reason TEXT,
    refund_status TEXT CHECK (refund_status IN ('NONE', 'PENDING', 'FULL_REFUND', 'RETAINED_PENALTY')) DEFAULT 'NONE',
    scheduled_date DATE NOT NULL,
    scheduled_time_slot TEXT NOT NULL, -- e.g. '12:00 PM - 01:30 PM'
    total_amount NUMERIC(8,2) NOT NULL,
    delivery_lat DOUBLE PRECISION NOT NULL,
    delivery_lng DOUBLE PRECISION NOT NULL,
    delivery_address TEXT NOT NULL,
    distance_km DOUBLE PRECISION NOT NULL,
    ondc_transaction_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. ORDER ITEMS
CREATE TABLE IF NOT EXISTS order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    menu_item_id UUID REFERENCES menu_items(id),
    quantity INT NOT NULL,
    unit_price NUMERIC(8,2) NOT NULL
);

-- 6. ONDC IGM TICKETS (Grievance Management)
CREATE TABLE IF NOT EXISTS igm_tickets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    issue_type TEXT CHECK (issue_type IN ('QUALITY', 'DELAY', 'WRONG_ITEM', 'MISSING_ITEM')),
    description TEXT NOT NULL,
    status TEXT CHECK (status IN ('OPEN', 'IN_PROGRESS', 'RESOLVED', 'CLOSED')) DEFAULT 'OPEN',
    created_by UUID REFERENCES profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. CHEF SETTLEMENT LEDGER
CREATE TABLE IF NOT EXISTS chef_settlements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kitchen_id UUID REFERENCES kitchens(id),
    order_id UUID REFERENCES orders(id),
    gross_amount NUMERIC(8,2) NOT NULL,
    network_fee NUMERIC(8,2) NOT NULL, -- 3% ONDC
    pg_fee NUMERIC(8,2) NOT NULL,      -- 2% Payment Gateway
    net_payout NUMERIC(8,2) NOT NULL,
    payout_status TEXT CHECK (payout_status IN ('PENDING', 'PROCESSING', 'PAID')) DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. PROMO CODES ENGINE
CREATE TABLE IF NOT EXISTS promo_codes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE NOT NULL,
    discount_type TEXT CHECK (discount_type IN ('flat', 'percent')) DEFAULT 'flat',
    discount_value NUMERIC(8,2) NOT NULL,
    min_order_value NUMERIC(8,2) DEFAULT 0,
    max_uses INT DEFAULT 1000,
    uses_count INT DEFAULT 0,
    applies_to TEXT DEFAULT 'all', -- 'all', 'instant', 'batch'
    expiry_date DATE NOT NULL DEFAULT (NOW() + INTERVAL '1 year')::DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. USER WALLET & CREDITS
CREATE TABLE IF NOT EXISTS user_wallet (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    balance NUMERIC(8,2) DEFAULT 0,
    last_credited_at TIMESTAMP WITH TIME ZONE,
    last_transaction TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 10. WALLET TRANSACTIONS
CREATE TABLE IF NOT EXISTS wallet_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wallet_id UUID REFERENCES user_wallet(id) ON DELETE CASCADE,
    amount NUMERIC(8,2) NOT NULL,
    type TEXT CHECK (type IN ('credit', 'debit')),
    reason TEXT,
    order_id UUID REFERENCES orders(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 11. RIDERS / DELIVERY PARTNERS
CREATE TABLE IF NOT EXISTS riders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    phone TEXT UNIQUE NOT NULL,
    aadhaar_no TEXT,
    dl_no TEXT,
    vehicle_no TEXT,
    is_available BOOLEAN DEFAULT false,
    current_lat DOUBLE PRECISION,
    current_lng DOUBLE PRECISION,
    rating NUMERIC(3,2) DEFAULT 5.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 12. ORDER-RIDER ASSIGNMENTS
CREATE TABLE IF NOT EXISTS order_riders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    rider_id UUID REFERENCES riders(id) ON DELETE CASCADE,
    assigned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    pickup_confirmed_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    delivery_otp TEXT,
    delivery_photo_url TEXT
);

-- 13. PUSH NOTIFICATION TOKENS
CREATE TABLE IF NOT EXISTS push_tokens (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    token TEXT NOT NULL,
    platform TEXT CHECK (platform IN ('android', 'ios', 'web')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 14. REFERRALS PROGRAM
CREATE TABLE IF NOT EXISTS referrals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    referrer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    referred_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    referral_code TEXT UNIQUE,
    credited_referrer BOOLEAN DEFAULT false,
    credited_referred BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 15. FAVORITE KITCHENS
CREATE TABLE IF NOT EXISTS favourites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    kitchen_id UUID REFERENCES kitchens(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, kitchen_id)
);

-- 16. SAVED ADDRESSES
CREATE TABLE IF NOT EXISTS saved_addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    label TEXT DEFAULT 'Home', -- 'Home', 'Work', 'Other'
    address_text TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    is_default BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 17. NOTIFICATIONS CENTER
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    type TEXT, -- 'order_update', 'promo', 'settlement', 'igm'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ROW-LEVEL SECURITY (RLS) POLICIES
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE kitchens ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "User Profile Privacy" ON profiles;
CREATE POLICY "User Profile Privacy" ON profiles FOR ALL USING (auth.uid() = id);

DROP POLICY IF EXISTS "Customer Order Access" ON orders;
CREATE POLICY "Customer Order Access" ON orders FOR SELECT USING (auth.uid() = customer_id);

DROP POLICY IF EXISTS "Kitchen Order Access" ON orders;
CREATE POLICY "Kitchen Order Access" ON orders FOR ALL USING (
  auth.uid() IN (SELECT owner_id FROM kitchens WHERE id = orders.kitchen_id)
);

-- KITCHEN BATCH CAPACITY TRIGGER (Max 10 meals per time slot)
CREATE OR REPLACE FUNCTION check_kitchen_slot_capacity()
RETURNS TRIGGER AS $$
DECLARE
    current_slot_orders INT;
    max_capacity INT := 10;
BEGIN
    SELECT COUNT(*) INTO current_slot_orders
    FROM orders
    WHERE kitchen_id = NEW.kitchen_id
      AND scheduled_date = NEW.scheduled_date
      AND scheduled_time_slot = NEW.scheduled_time_slot
      AND order_status IN ('pending', 'accepted', 'cooking');

    IF current_slot_orders >= max_capacity THEN
        RAISE EXCEPTION 'This delivery time slot is fully booked for this home kitchen.';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS enforce_kitchen_slot_limit ON orders;
CREATE TRIGGER enforce_kitchen_slot_limit
BEFORE INSERT ON orders
FOR EACH ROW EXECUTE FUNCTION check_kitchen_slot_capacity();

-- SEED DATA: INITIAL PROMO CODES
INSERT INTO promo_codes (code, discount_type, discount_value, min_order_value, applies_to, expiry_date)
VALUES 
    ('TASTENOVA50', 'flat', 50.00, 200.00, 'all', '2027-12-31'),
    ('WELCOME100', 'flat', 100.00, 300.00, 'all', '2027-12-31'),
    ('BATCH20', 'flat', 20.00, 150.00, 'batch', '2027-12-31')
ON CONFLICT (code) DO NOTHING;
