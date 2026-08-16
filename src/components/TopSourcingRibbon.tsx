import React from 'react';
import { Search, Zap, Download, Sliders, Github, MailCheck, TrendingUp, Users } from 'lucide-react';
import { SourcingCampaign } from '../types/ipc';

interface TopSourcingRibbonProps {
  campaign: SourcingCampaign;
  totalDiscovered: number;
  verifiedEmails: number;
  draftedCount: number;
  responseRate: number;
  onScoutContributors: () => void;
  onOpenAISettings: () => void;
}

export const TopSourcingRibbon: React.FC<TopSourcingRibbonProps> = ({
  campaign,
  totalDiscovered,
  verifiedEmails,
  draftedCount,
  responseRate,
  onScoutContributors,
  onOpenAISettings,
}) => {
  return (
    <div className="h-[72px] bg-[#0a101d] border-b border-[#1a2d4c] px-6 flex items-center justify-between shrink-0">
      {/* Left: Role Title & Active Campaign */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#38bdf8]/20 border border-[#38bdf8]/50 flex items-center justify-center text-[#38bdf8]">
          <Search className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-bold text-white text-base tracking-tight">{campaign.role_title}</h1>
            <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8]/30">
              Active Sourcing Campaign
            </span>
          </div>
          <p className="text-xs text-[#94a3b8] font-mono">
            GitHub GraphQL Scraper • Deep Technical PR & Commit Parsing
          </p>
        </div>
      </div>

      {/* Center: Sourcing Telemetry KPIs */}
      <div className="hidden lg:flex items-center gap-6 bg-[#04070d] px-4 py-2 rounded-lg border border-[#1a2d4c]">
        <div className="flex items-center gap-2">
          <Github className="w-4 h-4 text-[#8b949e]" />
          <span className="text-xs text-[#94a3b8]">Discovered:</span>
          <span className="text-xs font-mono font-bold text-white">{totalDiscovered}</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1a2d4c]" />
        <div className="flex items-center gap-2">
          <MailCheck className="w-4 h-4 text-[#10b981]" />
          <span className="text-xs text-[#94a3b8]">Verified Emails:</span>
          <span className="text-xs font-mono font-bold text-[#10b981]">{verifiedEmails} (85.7%)</span>
        </div>
        <div className="w-[1px] h-4 bg-[#1a2d4c]" />
        <div className="flex items-center gap-1.5 text-xs text-[#38bdf8] font-mono font-medium">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Reply Rate: {responseRate}%</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onScoutContributors}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold rounded-lg shadow-lg shadow-blue-950/30 transition-all cursor-pointer active:scale-95"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Scout GitHub Contributors</span>
        </button>

        <button
          onClick={() => alert('Exported candidate shortlist CSV for Ashby/Greenhouse.')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#111c30] hover:bg-[#1a2d4c] text-[#94a3b8] hover:text-white text-xs font-medium rounded-lg border border-[#1a2d4c] transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export ATS CSV</span>
        </button>

        <button
          onClick={onOpenAISettings}
          className="p-2 bg-[#111c30] hover:bg-[#1a2d4c] text-[#38bdf8] rounded-lg border border-[#1a2d4c] transition-all cursor-pointer"
          title="AI Model Settings"
        >
          <Sliders className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
