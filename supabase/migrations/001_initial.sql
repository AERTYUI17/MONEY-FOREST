-- Initial Database Migration for Money Forest - Algerian Digital Products Marketplace

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Categories Table
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  color VARCHAR(50) NOT NULL,
  icon VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Seed Categories Data (8 Categories standard for Algeria digital products)
INSERT INTO categories (name, slug, color, icon) VALUES
('E-Books & Writing', 'ebooks-writing', 'purple', 'BookOpen'),
('Development & Code', 'development-code', 'sky', 'Code'),
('Design & Creative', 'design-creative', 'pink', 'Palette'),
('Courses & Tutorials', 'courses-tutorials', 'orange', 'Video'),
('3D & Game Assets', '3d-game-assets', 'sun', 'Layers'),
('Photography & Video', 'photography-video', 'sky', 'Camera'),
('Music & Audio', 'music-audio', 'purple', 'Music'),
('Business & Planners', 'business-planners', 'lime', 'Briefcase');

-- Create Profiles/Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  role VARCHAR(50) CHECK (role IN ('creator', 'buyer')) NOT NULL,
  store_name VARCHAR(255),
  store_slug VARCHAR(255) UNIQUE,
  bio TEXT,
  avatar_url TEXT DEFAULT 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  banner_color VARCHAR(50) DEFAULT 'brand-green',
  ccp_number VARCHAR(100),
  ccp_key VARCHAR(10),
  baridimob_rip VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  price_dzd NUMERIC(12, 2) NOT NULL CHECK (price_dzd >= 0),
  category_id UUID REFERENCES categories(id) ON DELETE RESTRICT NOT NULL,
  cover_url TEXT NOT NULL,
  file_url TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'draft')) NOT NULL,
  rating_avg NUMERIC(3, 2) DEFAULT 0.00 NOT NULL,
  review_count INTEGER DEFAULT 0 NOT NULL,
  sales_count INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Orders Table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  buyer_email VARCHAR(255) NOT NULL,
  amount_dzd NUMERIC(12, 2) NOT NULL,
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')) NOT NULL,
  chargily_checkout_id VARCHAR(255),
  download_token VARCHAR(255) UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Downloads Table
CREATE TABLE downloads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  token VARCHAR(255) UNIQUE NOT NULL,
  download_count INTEGER DEFAULT 0 NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Reviews Table
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  buyer_id UUID REFERENCES users(id) ON DELETE SET NULL,
  buyer_email VARCHAR(255) NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Payouts Table (for CCP and Baridimob)
CREATE TABLE payouts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  amount_dzd NUMERIC(12, 2) NOT NULL CHECK (amount_dzd > 0),
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')) NOT NULL,
  method VARCHAR(50) CHECK (method IN ('ccp', 'baridimob')) NOT NULL,
  details JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create Creator Public Page Builder Configs Table
CREATE TABLE creator_pages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  store_name VARCHAR(255) NOT NULL,
  store_slug VARCHAR(255) UNIQUE NOT NULL,
  bio TEXT,
  avatar_url TEXT,
  banner_color VARCHAR(50) DEFAULT 'brand-green',
  social_links JSONB DEFAULT '{}'::jsonb NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Indexes for frequently queried columns
CREATE INDEX idx_products_creator ON products(creator_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_creator ON orders(creator_id);
CREATE INDEX idx_reviews_product ON reviews(product_id);
CREATE INDEX idx_downloads_token ON downloads(token);

-- Row Level Security (RLS) Configuration
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE downloads ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE creator_pages ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Allow public read for categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Allow public read for active products" ON products FOR SELECT USING (status = 'active');
CREATE POLICY "Allow public read for creator profiles" ON users FOR SELECT USING (true);
CREATE POLICY "Allow public read for public page designs" ON creator_pages FOR SELECT USING (true);
CREATE POLICY "Allow public read for reviews" ON reviews FOR SELECT USING (true);

-- User-specific read/write policies
CREATE POLICY "Users can edit own profile" ON users FOR ALL USING (auth.uid() = id);
CREATE POLICY "Creators can edit own products" ON products FOR ALL USING (auth.uid() = creator_id);
CREATE POLICY "Buyers can view own orders" ON orders FOR SELECT USING (auth.uid() = buyer_id OR buyer_email = auth.jwt()->>'email');
CREATE POLICY "Creators can view orders of their products" ON orders FOR SELECT USING (auth.uid() = creator_id);
CREATE POLICY "Buyers can download owned items" ON downloads FOR SELECT USING (true); -- Token validated at app layer
CREATE POLICY "Buyers can write reviews" ON reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Creators can request and view own payouts" ON payouts FOR ALL USING (auth.uid() = creator_id);
CREATE POLICY "Creators can edit own custom page builder" ON creator_pages FOR ALL USING (auth.uid() = creator_id);

-- Storage Buckets Setup
-- NOTE: In Supabase, bucket creation is done via insert to storage.buckets.
-- INSERT INTO storage.buckets (id, name, public) VALUES ('products-files', 'products-files', false);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('product-covers', 'product-covers', true);

-- Trigger Function to update products.rating_avg & review_count when a review is added
CREATE OR REPLACE FUNCTION update_product_rating_avg()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE products
  SET 
    rating_avg = COALESCE((SELECT AVG(rating)::NUMERIC(3,2) FROM reviews WHERE product_id = NEW.product_id), 0.00),
    review_count = (SELECT COUNT(*) FROM reviews WHERE product_id = NEW.product_id)
  WHERE id = NEW.product_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_review_inserted
AFTER INSERT OR UPDATE OR DELETE ON reviews
FOR EACH ROW
EXECUTE FUNCTION update_product_rating_avg();
