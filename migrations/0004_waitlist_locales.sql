-- The waitlist takes every site language. SQLite cannot change a CHECK constraint, so the table is rebuilt
-- with the same columns and rows.
CREATE TABLE waitlist_next (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'ru', 'uk', 'pt', 'es')),
  use_case TEXT CHECK (use_case IN ('agency', 'ecommerce', 'affiliate', 'automation', 'privacy', 'qa', 'other')),
  created_at INTEGER NOT NULL,
  confirm_token_hash TEXT UNIQUE,
  confirm_sent_at INTEGER,
  confirmed_at INTEGER,
  unsubscribe_token_hash TEXT NOT NULL UNIQUE,
  platform TEXT CHECK (platform IN ('windows', 'macos', 'linux'))
);

INSERT INTO waitlist_next (id, email, locale, use_case, created_at, confirm_token_hash, confirm_sent_at, confirmed_at, unsubscribe_token_hash, platform)
  SELECT id, email, locale, use_case, created_at, confirm_token_hash, confirm_sent_at, confirmed_at, unsubscribe_token_hash, platform FROM waitlist;

DROP TABLE waitlist;
ALTER TABLE waitlist_next RENAME TO waitlist;
CREATE INDEX waitlist_unconfirmed ON waitlist (created_at) WHERE confirmed_at IS NULL;
