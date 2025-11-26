ALTER TABLE auth.users ALTER COLUMN email_confirmed_at SET DEFAULT now();

UPDATE auth.users SET email_confirmed_at = now() WHERE email_confirmed_at IS NULL;
