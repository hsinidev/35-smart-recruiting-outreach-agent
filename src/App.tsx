import { useState, useEffect } from 'react';
import { TopSourcingRibbon } from './components/TopSourcingRibbon';
import { LeftCandidateLeaderboard } from './components/LeftCandidateLeaderboard';
import { CenterOutreachStudio } from './components/CenterOutreachStudio';
import { RightCandidateIntelligence } from './components/RightCandidateIntelligence';
import { DeveloperFooter } from './components/DeveloperFooter';
import { AISettingsModal } from './components/AISettingsModal';
import { SourcingData, SourcedCandidate } from './types/ipc';
import {
  fetchSourcingData,
  saveOutreachDraft,
  scoutGitHubContributors,
  INITIAL_SOURCING_DATA,
} from './services/tauri';

export function App() {
  const [data, setData] = useState<SourcingData>(INITIAL_SOURCING_DATA);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    INITIAL_SOURCING_DATA.candidates[0].id
  );
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);

  useEffect(() => {
    fetchSourcingData().then((res) => {
      if (res && res.candidates && res.candidates.length > 0) {
        setData(res);
      }
    });
  }, []);

  const selectedCandidate =
    data.candidates.find((c) => c.id === selectedCandidateId) || data.candidates[0];

  const handleSaveDraft = async (
    candidateId: string,
    subject: string,
    body: string,
    status: SourcedCandidate['status']
  ) => {
    await saveOutreachDraft(candidateId, subject, body, status);
    setData((prev) => ({
      ...prev,
      candidates: prev.candidates.map((c) =>
        c.id === candidateId ? { ...c, outreach_subject: subject, outreach_body: body, status } : c
      ),
    }));
  };

  const handleScoutContributors = async () => {
    const res = await scoutGitHubContributors('rust-tokio-distributed');
    alert(`Scouted ${res.scoutedCount} candidate profiles from GitHub GraphQL API.`);
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-[#04070d] text-[#f0f9ff] overflow-hidden select-none">
      {/* Top Sourcing Ribbon */}
      <TopSourcingRibbon
        campaign={data.campaign}
        totalDiscovered={data.total_discovered}
        verifiedEmails={data.verified_emails}
        draftedCount={data.drafted_count}
        responseRate={data.response_rate_percent}
        onScoutContributors={handleScoutContributors}
        onOpenAISettings={() => setIsAISettingsOpen(true)}
      />

      {/* Tri-Zone Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: Candidate Leaderboard */}
        <LeftCandidateLeaderboard
          candidates={data.candidates}
          selectedCandidateId={selectedCandidateId}
          onSelectCandidate={(id) => setSelectedCandidateId(id)}
        />

        {/* Center: Hyper-Personalized Outreach Studio */}
        <CenterOutreachStudio
          candidate={selectedCandidate}
          onSaveDraft={handleSaveDraft}
        />

        {/* Right: Technical Profile & ATS Push */}
        <RightCandidateIntelligence
          candidate={selectedCandidate}
        />
      </div>

      {/* Developer Footer */}
      <DeveloperFooter />

      {/* AI Settings Modal */}
      <AISettingsModal
        isOpen={isAISettingsOpen}
        onClose={() => setIsAISettingsOpen(false)}
      />
    </div>
  );
}

export default App;
