import React from 'react';
import { Database, Cpu, CheckCircle2, Github } from 'lucide-react';

export const DeveloperFooter: React.FC = () => {
  return (
    <footer className="h-7 bg-[#0a101d] border-t border-[#1a2d4c] px-4 flex items-center justify-between text-[11px] font-mono text-[#94a3b8] shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 text-[#10b981]">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Nordic Frost Talent Engine Active</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1a2d4c]" />
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-[#38bdf8]" />
          <span>rusqlite: candidate_scout.db (WAL)</span>
        </div>
        <div className="w-[1px] h-3.5 bg-[#1a2d4c]" />
        <div className="flex items-center gap-1.5">
          <Github className="w-3.5 h-3.5 text-[#8b949e]" />
          <span>GraphQL API Client: octocrab</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span>Memory: 52.6 MB</span>
        <div className="w-[1px] h-3.5 bg-[#1a2d4c]" />
        <span className="text-[#38bdf8]">Tauri v2 Native Desktop Host</span>
      </div>
    </footer>
  );
};
