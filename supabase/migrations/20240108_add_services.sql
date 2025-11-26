ALTER TABLE products ADD COLUMN IF NOT EXISTS service_type TEXT;

INSERT INTO products (name, description, price, image_url, category, game, service_type, in_stock, featured) VALUES
('Steam Wallet $10 - CS2', 'Add $10 to your Steam wallet for CS2 purchases', 10.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Wallet', true, false),
('Steam Wallet $25 - CS2', 'Add $25 to your Steam wallet for CS2 purchases', 25.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Wallet', true, false),
('Steam Wallet $50 - CS2', 'Add $50 to your Steam wallet for CS2 purchases', 50.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Wallet', true, false),
('Steam Gift Card $10 - CS2', 'Digital Steam gift card code delivered instantly', 10.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Gift Card', true, false),
('Steam Gift Card $25 - CS2', 'Digital Steam gift card code delivered instantly', 25.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Gift Card', true, false),
('Steam Gift Card $50 - CS2', 'Digital Steam gift card code delivered instantly', 50.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Steam Gift Card', true, false),
('Item Gifting Through Trade - CS2', 'Get CS2 items delivered via secure Steam trade', 15.00, 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=800&q=80', 'services', 'CS2', 'Item Gifting', true, false),

('Steam Wallet $10 - Dota 2', 'Add $10 to your Steam wallet for Dota 2 purchases', 10.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Wallet', true, false),
('Steam Wallet $25 - Dota 2', 'Add $25 to your Steam wallet for Dota 2 purchases', 25.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Wallet', true, false),
('Steam Wallet $50 - Dota 2', 'Add $50 to your Steam wallet for Dota 2 purchases', 50.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Wallet', true, false),
('Steam Gift Card $10 - Dota 2', 'Digital Steam gift card code delivered instantly', 10.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Gift Card', true, false),
('Steam Gift Card $25 - Dota 2', 'Digital Steam gift card code delivered instantly', 25.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Gift Card', true, false),
('Steam Gift Card $50 - Dota 2', 'Digital Steam gift card code delivered instantly', 50.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Steam Gift Card', true, false),
('Item Gifting - Dota 2', 'Receive Dota 2 items directly to your account', 20.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Item Gifting', true, false),
('Item Gifting Through Trade - Dota 2', 'Get Dota 2 items delivered via secure Steam trade', 15.00, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&q=80', 'services', 'Dota 2', 'Item Gifting', true, false),

('V-Bucks 1000 - Fortnite', '1000 Fortnite V-Bucks delivered directly to your account', 8.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks', true, false),
('V-Bucks 2800 - Fortnite', '2800 Fortnite V-Bucks delivered directly to your account', 20.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks', true, false),
('V-Bucks 5000 - Fortnite', '5000 Fortnite V-Bucks delivered directly to your account', 32.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks', true, false),
('V-Bucks 13500 - Fortnite', '13500 Fortnite V-Bucks delivered directly to your account', 80.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks', true, false),
('V-Bucks Gift Card $10 - Fortnite', 'Digital V-Bucks gift card code for Fortnite', 10.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks Gift Card', true, false),
('V-Bucks Gift Card $25 - Fortnite', 'Digital V-Bucks gift card code for Fortnite', 25.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks Gift Card', true, false),
('V-Bucks Gift Card $50 - Fortnite', 'Digital V-Bucks gift card code for Fortnite', 50.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'V-Bucks Gift Card', true, false),
('Item Gifting - Fortnite', 'Gift Fortnite items and skins to your account', 20.00, 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800&q=80', 'services', 'Fortnite', 'Item Gifting', true, false),

('Valorant Points 475 - Valorant', '475 Valorant Points (VP) delivered to your account', 5.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'Valorant Points', true, false),
('Valorant Points 1000 - Valorant', '1000 Valorant Points (VP) delivered to your account', 10.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'Valorant Points', true, false),
('Valorant Points 2050 - Valorant', '2050 Valorant Points (VP) delivered to your account', 20.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'Valorant Points', true, false),
('Valorant Points 3650 - Valorant', '3650 Valorant Points (VP) delivered to your account', 35.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'Valorant Points', true, false),
('Valorant Points 5350 - Valorant', '5350 Valorant Points (VP) delivered to your account', 50.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'Valorant Points', true, false),
('VP Gift Card $10 - Valorant', 'Digital Valorant Points gift card code', 10.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'VP Gift Card', true, false),
('VP Gift Card $25 - Valorant', 'Digital Valorant Points gift card code', 25.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'VP Gift Card', true, false),
('VP Gift Card $50 - Valorant', 'Digital Valorant Points gift card code', 50.00, 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&q=80', 'services', 'Valorant', 'VP Gift Card', true, false);
