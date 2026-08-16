import React, { useState, useEffect } from 'react';
import { Send, Sparkles, Edit3, Mail, RefreshCw, CheckCircle, ArrowRight } from 'lucide-react';
import { SourcedCandidate } from '../types/ipc';

interface CenterOutreachStudioProps {
  candidate: SourcedCandidate;
  onSaveDraft: (candidateId: string, subject: string, body: string, status: SourcedCandidate['status']) => void;
}

export const CenterOutreachStudio: React.FC<CenterOutreachStudioProps> = ({
  candidate,
  onSaveDraft,
}) => {
  const [subject, setSubject] = useState(candidate.outreach_subject || '');
  const [body, setBody] = useState(candidate.outreach_body || '');
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    setSubject(candidate.outreach_subject || '');
    setBody(candidate.outreach_body || '');
    setIsSent(candidate.status === 'sent');
  }, [candidate]);

  const handleSend = () => {
    onSaveDraft(candidate.id, subject, body, 'sent');
    setIsSent(true);
    alert(`Outreach email dispatched to ${candidate.email || candidate.full_name} via Gmail SMTP.`);
  };

  const handleRegeneratePitch = () => {
    const freshSubject = `Deep dive into your ${candidate.top_repo_name} architecture & Staff Role`;
    const freshBody = `Hi ${candidate.full_name.split(' ')[0]},\n\nI was reviewing your contributions to ${candidate.top_repo_name} and really liked your approach in ${candidate.recent_commit_snippet || 'recent PRs'}.\n\nOur team is scaling high-performance local desktop runtimes in Rust, and we would love to get your thoughts on our distributed storage design.\n\nWould you be open to a 15-minute introductory coffee chat this week?\n\nBest,\nTalent Team`;
    setSubject(freshSubject);
    setBody(freshBody);
    onSaveDraft(candidate.id, freshSubject, freshBody, 'drafted');
  };

  return (
    <div className="flex-1 bg-[#04070d] flex flex-col overflow-y-auto p-6 space-y-6">
      {/* Candidate Dossier Header */}
      <div className="bg-[#0a101d] border border-[#1a2d4c] rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#38bdf8]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-start justify-between relative z-10">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-extrabold text-white">{candidate.full_name}</h2>
              <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/30">
                @{candidate.github_username}
              </span>
            </div>
            <p className="text-xs text-[#94a3b8] font-mono mt-1.5">
              {candidate.company} • {candidate.location}
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono text-[#10b981] bg-[#10b981]/15 px-3 py-1 rounded-lg border border-[#10b981]/30">
              {candidate.email || 'Email via Apollo'}
            </span>
          </div>
        </div>

        {/* Technical Contribution Highlight */}
        {candidate.recent_commit_snippet && (
          <div className="mt-4 p-3 bg-[#04070d] rounded-xl border border-[#1a2d4c] text-xs font-mono text-[#38bdf8]">
            <span className="text-[#94a3b8] block text-[10px] uppercase font-bold mb-1">Key Open-Source Contribution:</span>
            {candidate.recent_commit_snippet}
          </div>
        )}
      </div>

      {/* Hyper-Personalized Outreach Drafter */}
      <div className="bg-[#0a101d] border border-[#1a2d4c] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#38bdf8]" />
            <h3 className="font-bold text-white text-sm">AI Hyper-Personalized Outreach Draft</h3>
          </div>

          <button
            onClick={handleRegeneratePitch}
            className="flex items-center gap-1.5 text-xs text-[#38bdf8] hover:text-white px-2.5 py-1 rounded-lg border border-[#1a2d4c] hover:bg-[#111c30] transition-all cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate with LLM</span>
          </button>
        </div>

        {/* Email Subject Line */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[#94a3b8]">Subject Line</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full bg-[#04070d] border border-[#1a2d4c] rounded-xl px-4 py-2.5 text-xs text-white placeholder-[#94a3b8]/50 focus:outline-none focus:border-[#38bdf8]"
          />
        </div>

        {/* Email Body Editor */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-[#94a3b8]">Email Body (Citing Specific PRs & Commits)</label>
          <textarea
            rows={8}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full bg-[#04070d] border border-[#1a2d4c] rounded-xl p-4 text-xs text-white font-mono leading-relaxed placeholder-[#94a3b8]/50 focus:outline-none focus:border-[#38bdf8]"
          />
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-2 border-t border-[#1a2d4c]">
          <span className="text-xs font-mono text-[#94a3b8]">
            Status: <strong className="uppercase text-white">{candidate.status}</strong>
          </span>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onSaveDraft(candidate.id, subject, body, 'drafted')}
              className="px-4 py-2 bg-[#111c30] hover:bg-[#1a2d4c] text-white text-xs font-semibold rounded-xl border border-[#1a2d4c] transition-all cursor-pointer"
            >
              Save Draft
            </button>

            <button
              onClick={handleSend}
              className="px-5 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-950/40 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{isSent ? 'Sent Already' : 'Send via Gmail / Instantly'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
