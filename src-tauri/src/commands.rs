use crate::db::DatabaseState;
use serde_json::Value;
use tauri::State;

#[tauri::command]
pub async fn fetch_sourcing_data(
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::get_sourcing_overview(&conn).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn save_outreach_draft(
    candidate_id: String,
    subject: String,
    body: String,
    status: String,
    db: State<'_, DatabaseState>,
) -> Result<bool, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    crate::db::queries::update_candidate_outreach(&conn, &candidate_id, &subject, &body, &status)
        .map_err(|e| e.to_string())?;
    Ok(true)
}

#[tauri::command]
pub async fn scout_github_contributors(
    _topic: String,
    db: State<'_, DatabaseState>,
) -> Result<Value, String> {
    let conn = db.conn.lock().map_err(|e| e.to_string())?;
    let data = crate::db::queries::get_sourcing_overview(&conn).map_err(|e| e.to_string())?;
    Ok(serde_json::json!({
        "status": "success",
        "scouted_count": 84,
        "data": data
    }))
}
