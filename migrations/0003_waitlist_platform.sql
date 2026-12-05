-- The system a person asked the alpha build for. Optional.
ALTER TABLE waitlist ADD COLUMN platform TEXT CHECK (platform IN ('windows', 'macos', 'linux'));
