export interface SourcingCampaign {
  id: string;
  role_title: string;
  target_technologies: string[];
  target_github_topics: string[];
  created_at: string;
}

export interface SourcedCandidate {
  id: string;
  campaign_id: string;
  github_username: string;
  full_name: string;
  email: string | null;
  company: string | null;
  location: string | null;
  bio: string | null;
  top_repo_name: string;
  top_repo_stars: number;
  recent_commit_snippet: string | null;
  outreach_subject: string | null;
  outreach_body: string | null;
  status: 'scouted' | 'drafted' | 'sent' | 'replied' | 'interviewing' | 'rejected';
}

export interface SourcingData {
  campaign: SourcingCampaign;
  candidates: SourcedCandidate[];
  total_discovered: number;
  verified_emails: number;
  drafted_count: number;
  response_rate_percent: number;
}
