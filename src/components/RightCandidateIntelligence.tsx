import React from 'react';
import { Github, Code2, Globe, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { SourcedCandidate } from '../types/ipc';

interface RightCandidateIntelligenceProps {
  candidate: SourcedCandidate;
}

export const RightCandidateIntelligence: React.FC<RightCandidateIntelligenceProps> = ({
  candidate,
}) => {
  return (
    <div className="w-[380px] bg-[#0a101d] border-l border-[#1a2d4c] flex flex-col shrink-0 overflow-y-auto p-5 space-y-6">
      {/* GitHub Open-Source DNA */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#38bdf8]">
          <Github className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-white">GitHub Intelligence DNA</h3>
        </div>

        <div className="p-4 bg-[#111c30] border border-[#1a2d4c] rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#94a3b8]">Top Crate / Repo:</span>
            <span className="text-white font-bold">{candidate.top_repo_name}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#94a3b8]">GitHub Stars:</span>
            <span className="text-[#f59e0b] font-bold">★ {candidate.top_repo_stars}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-[#94a3b8]">Core Language:</span>
            <span className="text-[#38bdf8] font-bold">Rust (Async / Tokio)</span>
          </div>

          <p className="text-[11px] text-[#94a3b8] leading-relaxed pt-2 border-t border-[#1a2d4c]">
            {candidate.bio}
          </p>
        </div>
      </div>

      {/* Target Stack Match Radar */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-[#10b981]">
          <Cpu className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Technical Stack Match</h4>
        </div>

        <div className="p-4 bg-[#04070d] border border-[#1a2d4c] rounded-xl space-y-2">
          {['Rust (100%)', 'Tokio Async (96%)', 'Raft Consensus (92%)', 'io_uring I/O (88%)'].map((tech) => (
            <div key={tech} className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-white">{tech.split(' ')[0]}</span>
              <span className="text-[#10b981] font-bold">{tech.split(' ')[1]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Direct ATS Pipeline Push */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-white">ATS Candidate Stage</h4>

        <button
          onClick={() => alert(`Candidate ${candidate.full_name} pushed to Greenhouse / Ashby Recruiting Pipeline.`)}
          className="w-full py-2.5 px-4 bg-[#111c30] hover:bg-[#1a2d4c] text-[#38bdf8] text-xs font-semibold rounded-xl border border-[#1a2d4c] flex items-center justify-between transition-all cursor-pointer"
        >
          <span>Push to Ashby / Greenhouse</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
