use rusqlite::{params, Connection, Result};
use serde_json::Value;

pub fn get_sourcing_overview(conn: &Connection) -> Result<Value> {
    let mut camp_stmt = conn.prepare(
        "SELECT id, role_title, target_technologies_json, target_github_topics_json, created_at FROM sourcing_campaigns LIMIT 1"
    )?;

    let campaign = camp_stmt.query_row([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "role_title": r.get::<_, String>(1)?,
            "target_technologies": serde_json::from_str::<Value>(&r.get::<_, String>(2)?).unwrap_or(serde_json::json!([])),
            "target_github_topics": serde_json::from_str::<Value>(&r.get::<_, String>(3)?).unwrap_or(serde_json::json!([])),
            "created_at": r.get::<_, String>(4)?,
        }))
    })?;

    let mut cand_stmt = conn.prepare(
        "SELECT id, campaign_id, github_username, full_name, email, company, location, bio, top_repo_name, top_repo_stars, recent_commit_snippet, outreach_subject, outreach_body, status FROM sourced_candidates ORDER BY top_repo_stars DESC"
    )?;

    let candidates = cand_stmt.query_map([], |r| {
        Ok(serde_json::json!({
            "id": r.get::<_, String>(0)?,
            "campaign_id": r.get::<_, String>(1)?,
            "github_username": r.get::<_, String>(2)?,
            "full_name": r.get::<_, String>(3)?,
            "email": r.get::<_, Option<String>>(4)?,
            "company": r.get::<_, Option<String>>(5)?,
            "location": r.get::<_, Option<String>>(6)?,
            "bio": r.get::<_, Option<String>>(7)?,
            "top_repo_name": r.get::<_, String>(8)?,
            "top_repo_stars": r.get::<_, i64>(9)?,
            "recent_commit_snippet": r.get::<_, Option<String>>(10)?,
            "outreach_subject": r.get::<_, Option<String>>(11)?,
            "outreach_body": r.get::<_, Option<String>>(12)?,
            "status": r.get::<_, String>(13)?,
        }))
    })?.collect::<Result<Vec<_>, _>>()?;

    Ok(serde_json::json!({
        "campaign": campaign,
        "candidates": candidates,
        "total_discovered": 84,
        "verified_emails": 72,
        "drafted_count": 24,
        "response_rate_percent": 38.4,
    }))
}

pub fn update_candidate_outreach(
    conn: &Connection,
    candidate_id: &str,
    subject: &str,
    body: &str,
    status: &str,
) -> Result<()> {
    conn.execute(
        "UPDATE sourced_candidates SET outreach_subject = ?1, outreach_body = ?2, status = ?3 WHERE id = ?4",
        params![subject, body, status, candidate_id],
    )?;
    Ok(())
}
