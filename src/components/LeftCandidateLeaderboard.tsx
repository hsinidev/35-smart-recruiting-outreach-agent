import React from 'react';
import { Github, Star, Mail, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { SourcedCandidate } from '../types/ipc';

interface LeftCandidateLeaderboardProps {
  candidates: SourcedCandidate[];
  selectedCandidateId: string;
  onSelectCandidate: (id: string) => void;
}

export const LeftCandidateLeaderboard: React.FC<LeftCandidateLeaderboardProps> = ({
  candidates,
  selectedCandidateId,
  onSelectCandidate,
}) => {
  return (
    <div className="w-[440px] bg-[#0a101d] border-r border-[#1a2d4c] flex flex-col shrink-0">
      {/* Header */}
      <div className="p-4 border-b border-[#1a2d4c] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Github className="w-4 h-4 text-[#38bdf8]" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Top Technical Contributors</h2>
        </div>
        <span className="text-xs font-mono text-[#94a3b8]">{candidates.length} Profiles</span>
      </div>

      {/* Candidate List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {candidates.map((cand) => {
          const isSelected = cand.id === selectedCandidateId;

          return (
            <div
              key={cand.id}
              onClick={() => onSelectCandidate(cand.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                isSelected
                  ? 'bg-[#111c30] border-[#38bdf8] shadow-lg shadow-blue-950/40 translate-x-1'
                  : 'bg-[#111c30]/60 hover:bg-[#111c30] border-[#1a2d4c]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#04070d] border border-[#1a2d4c] flex items-center justify-center font-bold text-xs text-[#38bdf8] font-mono">
                    @{cand.github_username.slice(0, 2)}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-white text-xs leading-tight">{cand.full_name}</h3>
                      <span className="text-[10px] font-mono text-[#94a3b8]">(@{cand.github_username})</span>
                    </div>
                    <p className="text-[11px] text-[#94a3b8] truncate max-w-[200px] mt-0.5">
                      {cand.company || 'Open Source Contributor'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] font-mono font-bold text-[#f59e0b] bg-[#f59e0b]/10 px-2 py-0.5 rounded border border-[#f59e0b]/30">
                  <Star className="w-3 h-3 fill-current" />
                  <span>★ {cand.top_repo_stars}</span>
                </div>
              </div>

              {/* Top Repo Pill */}
              <div className="bg-[#04070d] p-2 rounded-lg border border-[#1a2d4c] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#38bdf8] truncate font-medium">{cand.top_repo_name}</span>
                <span className="text-[10px] uppercase font-bold text-[#10b981]">{cand.status}</span>
              </div>

              <div className="flex items-center justify-between text-[10px] text-[#94a3b8] pt-1">
                <span className="truncate max-w-[180px]">{cand.location}</span>
                {cand.email && (
                  <span className="text-[#10b981] flex items-center gap-1">
                    <Mail className="w-3 h-3" />
                    <span>Verified Email</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
