-- The home-page headline shown when the address signed up (headline test). Empty for older sign-ups.
ALTER TABLE waitlist ADD COLUMN headline TEXT CHECK (headline IN ('a', 'b', 'c'));
