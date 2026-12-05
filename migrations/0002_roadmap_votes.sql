-- Public roadmap votes. No email address is stored: a voter is known by
-- HMAC-SHA256(ROADMAP_SECRET, email), and sessions by the SHA-256 of their token.
CREATE TABLE roadmap_voters (
  id TEXT PRIMARY KEY,
  email_hmac TEXT NOT NULL UNIQUE,
  created_at INTEGER NOT NULL,
  link_sent_at INTEGER
);

CREATE TABLE roadmap_sessions (
  token_hash TEXT PRIMARY KEY,
  voter_id TEXT NOT NULL REFERENCES roadmap_voters (id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  confirmed_at INTEGER,
  -- The item the visitor wanted to vote for before confirming; voted for on confirmation.
  pending_item TEXT
);

CREATE INDEX roadmap_sessions_unconfirmed ON roadmap_sessions (created_at) WHERE confirmed_at IS NULL;
CREATE INDEX roadmap_sessions_voter ON roadmap_sessions (voter_id);

CREATE TABLE roadmap_votes (
  item_id TEXT NOT NULL,
  voter_id TEXT NOT NULL REFERENCES roadmap_voters (id) ON DELETE CASCADE,
  created_at INTEGER NOT NULL,
  PRIMARY KEY (item_id, voter_id)
);

CREATE INDEX roadmap_votes_voter ON roadmap_votes (voter_id);
