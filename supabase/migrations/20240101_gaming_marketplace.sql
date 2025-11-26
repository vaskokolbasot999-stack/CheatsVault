CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  category TEXT NOT NULL,
  game TEXT NOT NULL,
  access_type TEXT,
  rank TEXT,
  skins INTEGER,
  rating DECIMAL(3, 2),
  in_stock BOOLEAN DEFAULT true,
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  payment_method TEXT,
  payment_email TEXT,
  telegram_username TEXT,
  discount_code TEXT,
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS wishlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS cart_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game TEXT NOT NULL,
  item_name TEXT NOT NULL,
  email TEXT NOT NULL,
  additional_info TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS discount_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  discount_percent DECIMAL(5, 2),
  discount_amount DECIMAL(10, 2),
  min_purchase DECIMAL(10, 2),
  max_uses INTEGER,
  current_uses INTEGER DEFAULT 0,
  expires_at TIMESTAMPTZ,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS price_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  target_price DECIMAL(10, 2) NOT NULL,
  notified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS recently_viewed (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  viewed_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  subscribed BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS flash_sales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  sale_price DECIMAL(10, 2) NOT NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  image_url TEXT,
  author_id UUID REFERENCES users(id),
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type TEXT NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO products (name, description, price, image_url, category, game, access_type, rank, skins, rating, in_stock, featured) VALUES
('CS2 Premier Ready Account', 'High-quality CS2 account ready for Premier matchmaking. Includes email access and full account control.', 49.99, 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', 'Accounts', 'CS2', 'Full Access', 'Premier Ready', 150, 4.8, true, true),
('Fortnite OG Account 500+ Skins', 'Rare OG Fortnite account with over 500 skins including exclusive items from early seasons.', 299.99, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'Accounts', 'Fortnite', 'Full Access', 'Unranked', 500, 4.9, true, true),
('Dota 2 Immortal Top 500', 'Elite Dota 2 account ranked in the top 500 Immortal players. Perfect for competitive gaming.', 599.99, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'Accounts', 'Dota 2', 'Full Access', 'Immortal Top 500', NULL, 5.0, true, true),
('Valorant Radiant Account', 'Radiant-ranked Valorant account with 7-day warranty. Steam access only, no email included.', 449.99, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'Accounts', 'Valorant', 'Game Access Only', 'Radiant', NULL, 4.7, true, false),
('CS2 Legit Cheat - Faceit Ready', 'Undetected CS2 cheat compatible with Faceit. Includes aimbot, triggerbot, and ESP features.', 29.99, 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&q=80', 'Cheats', 'CS2', NULL, NULL, NULL, 4.6, true, false),
('Fortnite Aimbot + ESP', 'Premium Fortnite cheat with advanced aimbot and ESP. Regular updates and 24/7 support.', 39.99, 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80', 'Cheats', 'Fortnite', NULL, NULL, NULL, 4.5, true, false),
('Universal HWID Spoofer', 'Works with all games to bypass hardware bans. Easy to use with instant activation.', 19.99, 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80', 'Services', 'All Games', NULL, NULL, NULL, 4.8, true, true),
('CS2 Prime Status Account', 'CS2 account with Prime Status. Limited access with 7-day warranty.', 24.99, 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&q=80', 'Accounts', 'CS2', 'Game Access Only', 'Prime Status', NULL, 4.4, true, false),
('Fortnite Ranked Account 200+ Skins', 'Ranked Fortnite account with 200+ skins. Full access with email included.', 149.99, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'Accounts', 'Fortnite', 'Full Access', 'Ranked', 200, 4.6, true, false),
('Dota 2 8500 MMR Account', 'High MMR Dota 2 account perfect for competitive play. Full access included.', 399.99, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'Accounts', 'Dota 2', 'Full Access', '8500 MMR', NULL, 4.8, true, false),
('Valorant Unranked Account', 'Fresh Valorant account ready for ranking. Limited access with warranty.', 29.99, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'Accounts', 'Valorant', 'Game Access Only', 'Unranked', NULL, 4.3, true, false),
('CS2 Rage Cheat', 'Powerful CS2 rage cheat with all features. Currently out of stock.', 49.99, 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=800&q=80', 'Cheats', 'CS2', NULL, NULL, NULL, 4.7, false, false);
