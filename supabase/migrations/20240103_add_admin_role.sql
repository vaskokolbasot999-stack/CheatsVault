ALTER TABLE users ADD COLUMN IF NOT EXISTS is_admin BOOLEAN DEFAULT false;

UPDATE users SET is_admin = true WHERE email = 'pavlecucanov907@gmail.com';
