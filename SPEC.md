# Smart Candidate Sourcing & Personalized Outreach Agent (`35-smart-recruiting-outreach-agent`)

**Application ID**: `35`  
**Domain**: Technical Recruiting, GitHub / LinkedIn Candidate Scouting & Hyper-Personalized Cold Outreach  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Nordic Frost Talent (Scouting Studio & Personalized Outreach Desk)"
Designed to feel like a high-precision technical talent hunting station, featuring cool glacier blue and electric cobalt highlights, GitHub repository contribution charts, and hyper-personalized email drafters that cite real open-source work.

- **Primary Color Palette**:
  - `bg-base`: `#04070d` (Deep Glacier Obsidian)
  - `surface-scout`: `#0a101d` (Dark Talent Container)
  - `surface-card`: `#111c30` (Elevated Candidate & Repo Card)
  - `accent-frost`: `#38bdf8` (Primary Frost Cyan Glow)
  - `accent-cobalt`: `#2563eb` (Action Blue Accent)
  - `accent-github`: `#8b949e` (GitHub Star & Fork Gray)
  - `accent-emerald`: `#10b981` (Verified Personal Email & High Match Green)
  - `border-frost`: `#1a2d4c` (Subtle 1px Glacier Border)
  - `text-primary`: `#f0f9ff` (Ice White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Inter`, `Plus Jakarta Sans`, sans-serif
  - Monospace Code Font: `JetBrains Mono` (for GitHub repo names `tokio-rs/tokio`, star counts `★ 24.5k`, commit hashes, and candidate email handles)
  - Skill Badges: Rounded frost cyan pills with technology icons

- **Window Layout & Structure (Candidate Scouting & Outreach Deck)**:
  - **Zone 1 (Top Sourcing Campaign & Quota Ribbon - 72px fixed)**:
    - Active Search Campaign: `Staff Distributed Systems Engineer (Rust / Tokio / Raft)`.
    - Sourcing Telemetry: Candidates Discovered (`84`), Verified Emails Found (`72`), Outreach Drafted (`24`), Response Rate (`38.4%`).
    - Quick Action: `🔍 Scout GitHub Contributors by Topic`, `⚡ Batch Personalize All Drafts`.
  - **Zone 2 (Left Sourced Candidate Leaderboard - 460px fixed)**:
    - Candidate Dossier Cards: Avatar, Full Name, Current Company (`Staff Eng at Cloudflare`), Top Open-Source Repos (e.g. `raft-rs ★ 1.2k`), Discovered Location, and Verified Email Pill.
  - **Zone 3 (Right Hyper-Personalized Outreach Studio - Fluid Flex-1)**:
    - Personalization Context: Displays candidate's most recent blog post, GitHub PR commit, and technical achievements.
    - AI Outreach Drafter: Generates custom, non-spammy cold emails that reference their specific technical work (not generic buzzwords).
    - 1-Click Action Hub: `Send via Gmail / Instantly`, `Export Shortlist to CSV`, `Push Candidate to Ashby / Greenhouse`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Top software engineers ignore 99% of recruiter emails because standard LinkedIn InMails are generic, automated spam that fail to mention their actual technical contributions. Sourcing high-caliber engineers on GitHub and writing bespoke personalized emails takes 30+ minutes per candidate.

### Operational Solution
A native desktop talent agent that queries GitHub's GraphQL API to find top contributors to specific open-source libraries, enriches their verified email addresses, uses an LLM to read their recent commit messages and blog posts, and drafts genuine, hyper-personalized outreach emails in seconds.

```mermaid
graph TD
    A["Target Tech Stack / GitHub Topic Query"] --> B["Rust GitHub GraphQL Scraper (octocrab)"]
    B --> C["Extract Top Contributors & Recent Commits"]
    C --> D["Apollo / Hunter.io Email Enrichment Engine"]
    D --> E["Local SQLite Sourced Candidate DB"]
    E --> F["LLM Technical Outreach Drafter (cites specific PRs/Repos)"]
    F --> G["React 19 Nordic Frost Talent Studio"]
    G -->|"1-Click Action"| H["Dispatch via Instantly / Lemlist / Gmail SMTP"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: candidate_scout.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS sourcing_campaigns (
    id TEXT PRIMARY KEY,                       -- UUID v4
    role_title TEXT NOT NULL,                  -- e.g. "Staff Rust Engineer"
    target_technologies_json TEXT NOT NULL,    -- JSON array: ["rust", "tokio", "raft"]
    target_github_topics_json TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS sourced_candidates (
    id TEXT PRIMARY KEY,                       -- UUID v4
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
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct SourcedCandidateDTO {
    pub id: String,
    pub github_username: String,
    pub name: String,
    pub email: Option<String>,
    pub company: Option<String>,
    pub top_repo: String,
    pub stars: u32,
    pub status: String,
}

#[command]
pub async fn scout_github_repos(topic: String, min_stars: u32) -> Result<Vec<SourcedCandidateDTO>, String> {
    // Queries GitHub GraphQL API for top repository contributors and saves to SQLite
    Ok(vec![])
}

#[command]
pub async fn generate_personalized_pitch(candidate_id: String) -> Result<serde_json::Value, String> {
    // Queries LLM to write outreach email citing specific commit history and repo achievements
    Ok(serde_json::json!({
        "subject": "Loved your implementation of zero-copy buffer pools in raft-rs",
        "body": "Hi Alex,\n\nI was reviewing your recent PR #84 on raft-rs regarding zero-copy memory buffers..."
    }))
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface SourcedCandidate {
  id: string;
  github_username: string;
  name: string;
  email: string | null;
  company: string | null;
  top_repo: string;
  stars: number;
  status: 'scouted' | 'drafted' | 'sent' | 'replied' | 'interviewing' | 'rejected';
}
```

---

## 🌐 5. External APIs, GitHub GraphQL & Outbound Gateways

| Integration | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **GitHub GraphQL API** | HTTPS GraphQL | `POST https://api.github.com/graphql` | `Bearer {GITHUB_PAT}` |
| **Apollo.io B2B Matcher** | HTTPS REST | `POST https://api.apollo.io/v1/people/match` | `Bearer {APOLLO_KEY}` |
| **Instantly / Lemlist API** | HTTPS REST | `POST https://api.instantly.ai/v2/...` | `Bearer {API_KEY}` |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [GitHub Search API for Repos & Users](https://docs.github.com/en/rest/search) - *Scouting active contributors*
- [Apollo.io People Enrichment API](https://apolloio.github.io/apollo-api-docs/) - *Finding verified emails*
- [Instantly.ai Sequences API](https://developer.instantly.ai/) - *Scheduling cold recruiter sequences*

### Reference GitHub Repositories
- [XAMPPRocky/octocrab](https://github.com/XAMPPRocky/octocrab) - *GitHub client library in Rust*
- [instantly-ai/api-client](https://github.com/instantly-ai) - *Cold email API integrations*

### Realistic Candidate Sourcing Mock Payload (`test_data/sourced_candidate.json`)
```json
{
  "github_username": "alex_systems",
  "full_name": "Alex Mercer",
  "email": "alex.mercer@systemsdev.io",
  "company": "Senior Systems Engineer at Cloudflare",
  "location": "San Francisco, CA (Open to Remote)",
  "top_repository": "alex_systems/raft-zero-copy (1,240 ★)",
  "recent_contribution": "Merged PR #42: Optimized async memory allocation reducing lock contention by 34%",
  "personalized_outreach_draft": {
    "subject": "Your work on raft-zero-copy & memory optimization at Antigravity",
    "body": "Hi Alex,\n\nI came across your raft-zero-copy crate on GitHub and was really impressed by how you solved lock contention in async buffer allocations in PR #42.\n\nWe are currently building a high-throughput desktop automation runtime in Rust with zero cloud reliance, and we need a Staff Engineer to lead our low-latency distributed engine.\n\nWould you be open to a casual 15-minute chat this Thursday to explore what we are building?\n\nBest regards,\nEngineering Team"
  }
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: GitHub GraphQL Repository & Contributor Scraper**:
  - Search GitHub for trending repositories by topic (e.g. `rust`, `tokio`, `distributed-systems`).
  - Extract top committers, PR authors, and active repository maintainers.
- [ ] **Phase 2: Verified Email Discovery Engine**:
  - Enrich public profiles with verified personal emails using Apollo.io and Hunter.io APIs.
- [ ] **Phase 3: Nordic Frost Talent React 19 Frontend**:
  - Build candidate leaderboard with GitHub star badges and repository links.
  - Design personalized email editor with live preview and tone adjusters.
- [ ] **Phase 4: LLM Contextual Pitch Synthesizer**:
  - Read candidate commit messages and repo READMEs to draft genuine, non-templated technical outreach.
- [ ] **Phase 5: Outbound Sequence Dispatcher**:
  - Dispatch emails directly through Instantly or personal Gmail SMTP accounts.
- [ ] **Phase 6: ATS Export Bridge**:
  - Push interested candidates directly into Ashby, Greenhouse, or Lever ATS pipelines.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Scouting Speed**: 50 candidate profiles scraped, enriched, and drafted in `< 8 seconds`.
- **Memory Footprint**: `< 54 MB` RAM in active sourcing mode.
- **Deliverability Guarantee**: 100% verified deliverable email addresses tested via in-process MX checks.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/35-smart-recruiting-outreach-agent/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`35-smart-recruiting-outreach-agent.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
