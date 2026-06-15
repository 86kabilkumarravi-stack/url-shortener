CREATE TABLE IF NOT EXISTS url_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  url_id UUID NOT NULL REFERENCES urls(id) ON DELETE CASCADE,
  ip_address VARCHAR(45),
  user_agent TEXT,
  referer TEXT,
  visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_url_visits_url_id ON url_visits (url_id);
CREATE INDEX IF NOT EXISTS idx_url_visits_visited_at ON url_visits (visited_at DESC);
