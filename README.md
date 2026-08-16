# Outreach Emerald — Personalized Recruiting Outreach & Candidate Pipeline

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-35-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**AI candidate sourcing and personalized email sequence orchestrator that builds custom outreach dossiers based on GitHub/LinkedIn profiles with automated reply tracking.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/35-smart-recruiting-outreach-agent/issues)

</div>

---

## ⚡ Overview

**Outreach Emerald — Personalized Recruiting Outreach & Candidate Pipeline (`35-smart-recruiting-outreach-agent`)** is an enterprise-grade desktop automation application designed for **Talent Sourcing, Cold Outreach, Multi-Step Email Sequences & Candidate CRM**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Outreach Emerald (Target Crosshairs & Candidate Sequence)
- **Base Canvas (`bg-base`)**: `#040907` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#08140f` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#10b981` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 🎯 Deep Candidate Profile Personalization: Ingests GitHub repositories and portfolios to draft tailored technical opening lines.
- 📬 Multi-Step Automated Sequences: Schedules follow-ups with variable delays and smart reply detection.
- 📊 Pipeline Conversion Analytics: Tracks open rates, reply percentages, and screen scheduling rates across roles.
- 🤖 AI Tone & Seniority Calibrator: Adjusts pitch tone between Staff Engineers, Directors, and Individual Contributors.
- 📦 Standalone Windows Studio: 100% offline-ready with local SQLite campaign and sequence vault.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `recruiting_campaigns` | Active hiring campaigns, target job roles, sequence templates, and sender accounts |
| `prospective_candidates` | Candidate names, current companies, GitHub links, sequence steps, and statuses |
| `outreach_messages` | Generated email drafts, scheduled dispatch timestamps, and response events |
| `reply_analytics` | Reply sentiment classifications, meeting booked flags, and response latencies |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_campaign_data` | Loads active candidate pipeline, sequence stages, and response metrics |
| `generate_personalized_pitch` | Synthesizes tailored cold email using candidate GitHub/work context |
| `advance_candidate_stage` | Updates candidate sequence status and schedules follow-up cadence |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/35-smart-recruiting-outreach-agent/dist/
├── desktop/
│   └── 35-smart-recruiting-outreach-agent.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/35-smart-recruiting-outreach-agent dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/35-smart-recruiting-outreach-agent tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/35-smart-recruiting-outreach-agent build
# Output will be located in apps/35-smart-recruiting-outreach-agent/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/35-smart-recruiting-outreach-agent exec tauri build --no-bundle
# Output standalone executable will be located in apps/35-smart-recruiting-outreach-agent/dist/desktop/35-smart-recruiting-outreach-agent.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/35-smart-recruiting-outreach-agent](https://github.com/hsinidev/35-smart-recruiting-outreach-agent)
- **License**: MIT License — Free for commercial and private use.
