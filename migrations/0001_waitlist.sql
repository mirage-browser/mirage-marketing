-- Waitlist with double opt-in. Applied with: wrangler d1 migrations apply mirage-site
-- Tokens are stored only as SHA-256; addresses are deleted on unsubscribe and after 30 days unconfirmed.
CREATE TABLE waitlist (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'ru')),
  use_case TEXT CHECK (use_case IN ('agency', 'ecommerce', 'affiliate', 'automation', 'privacy', 'qa', 'other')),
  created_at INTEGER NOT NULL,
  confirm_token_hash TEXT UNIQUE,
  confirm_sent_at INTEGER,
  confirmed_at INTEGER,
  unsubscribe_token_hash TEXT NOT NULL UNIQUE
);

CREATE INDEX waitlist_unconfirmed ON waitlist (created_at) WHERE confirmed_at IS NULL;
