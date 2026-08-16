use rusqlite::{params, Connection, Result};

pub fn seed_initial_candidates(conn: &Connection) -> Result<()> {
    let mut count_stmt = conn.prepare("SELECT COUNT(*) FROM sourcing_campaigns")?;
    let count: i64 = count_stmt.query_row([], |r| r.get(0))?;
    if count > 0 {
        return Ok(());
    }

    conn.execute(
        "INSERT INTO sourcing_campaigns (id, role_title, target_technologies_json, target_github_topics_json) VALUES (?1, ?2, ?3, ?4)",
        params![
            "camp_rust_staff",
            "Staff Distributed Systems Engineer",
            "[\"Rust\", \"Tokio\", \"Raft\", \"io_uring\", \"gRPC\"]",
            "[\"distributed-systems\", \"rust-lang\", \"consensus\", \"storage-engine\"]"
        ],
    )?;

    let candidates = vec![
        (
            "cand_1",
            "camp_rust_staff",
            "alex_systems",
            "Alex Mercer",
            Some("alex.mercer@systemsdev.io"),
            Some("Staff Systems Engineer at Cloudflare"),
            "San Francisco, CA (Open to Remote)",
            "Building low-latency distributed primitives and consensus state machines in Rust.",
            "alex_systems/raft-zero-copy",
            1240,
            "Merged PR #42: Optimized async memory allocation reducing lock contention by 34%",
            "Your work on raft-zero-copy & memory optimization at Antigravity",
            "Hi Alex,\n\nI came across your raft-zero-copy crate on GitHub and was really impressed by how you solved lock contention in async buffer allocations in PR #42.\n\nWe are currently building a high-throughput desktop automation runtime in Rust with zero cloud reliance, and we need a Staff Engineer to lead our low-latency distributed engine.\n\nWould you be open to a casual 15-minute chat this Thursday to explore what we are building?\n\nBest regards,\nEngineering Team",
            "drafted"
        ),
        (
            "cand_2",
            "camp_rust_staff",
            "elena_async",
            "Elena Rostova",
            Some("elena.r@tokiocommunity.org"),
            Some("Principal Core Maintainer"),
            "Berlin, Germany",
            "Contributor to Tokio async ecosystem. Passionate about zero-cost abstractions & io_uring.",
            "elena_async/iouring-ringbuffer",
            890,
            "Commit e941fa: Kernel submission queue polling with zero context-switching overhead",
            "Loved your io_uring kernel submission queue optimization",
            "Hi Elena,\n\nI was studying your iouring-ringbuffer repository and noticed your commit regarding kernel submission queue polling with zero context switching.\n\nOur team is architecting native Rust engines for cross-platform desktop virtualization, and your expertise in async kernel I/O is exactly what we need.\n\nLet me know if you'd be interested in taking a look at our architecture RFC.\n\nWarmly,\nTalent Team",
            "drafted"
        ),
        (
            "cand_3",
            "camp_rust_staff",
            "kenji_db",
            "Kenji Takahashi",
            Some("kenji@tokyodb.io"),
            Some("Senior Database Engineer at Fastly"),
            "Tokyo, Japan",
            "LSM-Tree storage engines, Write-Ahead Logging & distributed MVCC in Rust.",
            "kenji_db/lsm-compact-rs",
            2150,
            "PR #19: Tiered compaction strategy reducing write amplification by 2.4x",
            "Praise for your tiered compaction algorithm in lsm-compact-rs",
            "Hi Kenji,\n\nI came across your work on tiered compaction in lsm-compact-rs. Reducing write amplification by 2.4x on high-IOPS NVMe drives is phenomenal.\n\nWe are scaling local embedded SQLite and key-value storage across 50 enterprise desktop apps.\n\nWould you be open to connecting for a quick virtual coffee?\n\nCheers,\nTalent Scouting Team",
            "scouted"
        ),
    ];

    for c in candidates {
        conn.execute(
            "INSERT INTO sourced_candidates (id, campaign_id, github_username, full_name, email, company, location, bio, top_repo_name, top_repo_stars, recent_commit_snippet, outreach_subject, outreach_body, status) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14)",
            params![c.0, c.1, c.2, c.3, c.4, c.5, c.6, c.7, c.8, c.9, c.10, c.11, c.12, c.13],
        )?;
    }

    Ok(())
}
