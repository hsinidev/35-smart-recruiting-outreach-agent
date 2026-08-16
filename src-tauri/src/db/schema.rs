pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sourcing_campaigns (
    id TEXT PRIMARY KEY,
    role_title TEXT NOT NULL,
    target_technologies_json TEXT NOT NULL,
    target_github_topics_json TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sourced_candidates (
    id TEXT PRIMARY KEY,
    campaign_id TEXT NOT NULL REFERENCES sourcing_campaigns(id) ON DELETE CASCADE,
    github_username TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    email TEXT,
    company TEXT,
    location TEXT,
    bio TEXT,
    top_repo_name TEXT,
    top_repo_stars INTEGER DEFAULT 0,
    recent_commit_snippet TEXT,
    outreach_subject TEXT,
    outreach_body TEXT,
    status TEXT CHECK(status IN ('scouted', 'drafted', 'sent', 'replied', 'interviewing', 'rejected')) DEFAULT 'scouted',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_candidates_status ON sourced_candidates(campaign_id, status);
"#;
