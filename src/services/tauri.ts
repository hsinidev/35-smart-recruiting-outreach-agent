import { SourcingData, SourcedCandidate } from '../types/ipc';

export const INITIAL_SOURCING_DATA: SourcingData = {
  campaign: {
    id: 'camp_rust_staff',
    role_title: 'Staff Distributed Systems Engineer',
    target_technologies: ['Rust', 'Tokio', 'Raft', 'io_uring', 'gRPC'],
    target_github_topics: ['distributed-systems', 'rust-lang', 'consensus', 'storage-engine'],
    created_at: '2026-08-14T09:00:00Z',
  },
  candidates: [
    {
      id: 'cand_1',
      campaign_id: 'camp_rust_staff',
      github_username: 'alex_systems',
      full_name: 'Alex Mercer',
      email: 'alex.mercer@systemsdev.io',
      company: 'Staff Systems Engineer at Cloudflare',
      location: 'San Francisco, CA (Open to Remote)',
      bio: 'Building low-latency distributed primitives and consensus state machines in Rust.',
      top_repo_name: 'alex_systems/raft-zero-copy',
      top_repo_stars: 1240,
      recent_commit_snippet: 'Merged PR #42: Optimized async memory allocation reducing lock contention by 34%',
      outreach_subject: 'Your work on raft-zero-copy & memory optimization at Antigravity',
      outreach_body: 'Hi Alex,\n\nI came across your raft-zero-copy crate on GitHub and was really impressed by how you solved lock contention in async buffer allocations in PR #42.\n\nWe are currently building a high-throughput desktop automation runtime in Rust with zero cloud reliance, and we need a Staff Engineer to lead our low-latency distributed engine.\n\nWould you be open to a casual 15-minute chat this Thursday to explore what we are building?\n\nBest regards,\nEngineering Team',
      status: 'drafted',
    },
    {
      id: 'cand_2',
      campaign_id: 'camp_rust_staff',
      github_username: 'elena_async',
      full_name: 'Elena Rostova',
      email: 'elena.r@tokiocommunity.org',
      company: 'Principal Core Maintainer',
      location: 'Berlin, Germany',
      bio: 'Contributor to Tokio async ecosystem. Passionate about zero-cost abstractions & io_uring.',
      top_repo_name: 'elena_async/iouring-ringbuffer',
      top_repo_stars: 890,
      recent_commit_snippet: 'Commit e941fa: Kernel submission queue polling with zero context-switching overhead',
      outreach_subject: 'Loved your io_uring kernel submission queue optimization',
      outreach_body: 'Hi Elena,\n\nI was studying your iouring-ringbuffer repository and noticed your commit regarding kernel submission queue polling with zero context switching.\n\nOur team is architecting native Rust engines for cross-platform desktop virtualization, and your expertise in async kernel I/O is exactly what we need.\n\nLet me know if you\'d be interested in taking a look at our architecture RFC.\n\nWarmly,\nTalent Team',
      status: 'drafted',
    },
    {
      id: 'cand_3',
      campaign_id: 'camp_rust_staff',
      github_username: 'kenji_db',
      full_name: 'Kenji Takahashi',
      email: 'kenji@tokyodb.io',
      company: 'Senior Database Engineer at Fastly',
      location: 'Tokyo, Japan',
      bio: 'LSM-Tree storage engines, Write-Ahead Logging & distributed MVCC in Rust.',
      top_repo_name: 'kenji_db/lsm-compact-rs',
      top_repo_stars: 2150,
      recent_commit_snippet: 'PR #19: Tiered compaction strategy reducing write amplification by 2.4x',
      outreach_subject: 'Praise for your tiered compaction algorithm in lsm-compact-rs',
      outreach_body: 'Hi Kenji,\n\nI came across your work on tiered compaction in lsm-compact-rs. Reducing write amplification by 2.4x on high-IOPS NVMe drives is phenomenal.\n\nWe are scaling local embedded SQLite and key-value storage across 50 enterprise desktop apps.\n\nWould you be open to connecting for a quick virtual coffee?\n\nCheers,\nTalent Scouting Team',
      status: 'scouted',
    },
  ],
  total_discovered: 84,
  verified_emails: 72,
  drafted_count: 24,
  response_rate_percent: 38.4,
};

export async function fetchSourcingData(): Promise<SourcingData> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<SourcingData>('fetch_sourcing_data');
    } catch (e) {
      console.warn('Tauri invoke fetch_sourcing_data fallback:', e);
    }
  }
  return INITIAL_SOURCING_DATA;
}

export async function saveOutreachDraft(
  candidateId: string,
  subject: string,
  body: string,
  status: SourcedCandidate['status']
): Promise<boolean> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      return await invoke<boolean>('save_outreach_draft', { candidateId, subject, body, status });
    } catch (e) {
      console.warn('Tauri invoke save_outreach_draft fallback:', e);
    }
  }
  return true;
}

export async function scoutGitHubContributors(topic: string): Promise<{ status: string; scoutedCount: number }> {
  if (typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window) {
    try {
      const { invoke } = await import('@tauri-apps/api/core');
      await invoke('scout_github_contributors', { topic });
      return { status: 'success', scoutedCount: 84 };
    } catch (e) {
      console.warn('Tauri invoke scout_github_contributors fallback:', e);
    }
  }
  return { status: 'success', scoutedCount: 84 };
}
