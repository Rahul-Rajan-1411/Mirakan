-- Enums
CREATE TYPE gender_type AS ENUM ('boys', 'girls', 'unisex');
CREATE TYPE age_group_type AS ENUM ('toddler', 'kids', 'pre_teen');
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'delivered', 'returned', 'completed');
CREATE TYPE delivery_method AS ENUM ('home_delivery', 'store_pickup');
CREATE TYPE return_method AS ENUM ('courier_return', 'store_dropoff');

-- Categories
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Occasions
CREATE TABLE occasions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  category_id UUID NOT NULL REFERENCES categories(id),
  gender gender_type NOT NULL DEFAULT 'unisex',
  age_group age_group_type NOT NULL DEFAULT 'kids',
  rental_price_3day INTEGER NOT NULL,
  rental_price_7day INTEGER NOT NULL,
  rental_price_14day INTEGER NOT NULL,
  deposit INTEGER NOT NULL DEFAULT 500,
  sizes TEXT[] NOT NULL DEFAULT '{}',
  images TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Product-Occasion join table
CREATE TABLE product_occasions (
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  occasion_id UUID NOT NULL REFERENCES occasions(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, occasion_id)
);

-- Size Charts
CREATE TABLE size_charts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  size_label TEXT NOT NULL,
  age_range TEXT NOT NULL,
  height_cm TEXT NOT NULL,
  chest_cm TEXT NOT NULL,
  waist_cm TEXT NOT NULL,
  hip_cm TEXT NOT NULL,
  shoulder_cm TEXT NOT NULL,
  arm_length_cm TEXT NOT NULL,
  leg_length_cm TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Orders
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT NOT NULL UNIQUE DEFAULT 'MK-' || LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0'),
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  delivery_method delivery_method NOT NULL,
  delivery_address TEXT,
  return_method return_method NOT NULL,
  items JSONB NOT NULL,
  subtotal INTEGER NOT NULL,
  deposit_total INTEGER NOT NULL,
  delivery_fee INTEGER NOT NULL DEFAULT 0,
  return_fee INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL,
  status order_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_gender ON products(gender);
CREATE INDEX idx_products_age_group ON products(age_group);
CREATE INDEX idx_products_featured ON products(featured) WHERE featured = TRUE;
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_email ON orders(customer_email);

-- RLS Policies
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE occasions ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_occasions ENABLE ROW LEVEL SECURITY;
ALTER TABLE size_charts ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Public read access for catalog
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public read occasions" ON occasions FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);
CREATE POLICY "Public read product_occasions" ON product_occasions FOR SELECT USING (true);
CREATE POLICY "Public read size_charts" ON size_charts FOR SELECT USING (true);

-- Public insert for orders (guest checkout)
CREATE POLICY "Public insert orders" ON orders FOR INSERT WITH CHECK (true);
-- Orders: only read your own orders (by email, but for now allow public read too)
CREATE POLICY "Public read orders" ON orders FOR SELECT USING (true);
