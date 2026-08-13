import React from 'react';
import { useApp } from '../../context/AppContext';
import { Play, Square, Sparkles, CheckCircle2 } from 'lucide-react';

export const JudgeDemoBanner: React.FC = () => {
  const { isJudgeDemoRunning, judgeDemoStep, stopJudgeDemo } = useApp();

  if (!isJudgeDemoRunning) return null;

  const steps = [
    { title: 'Normal Operational State', desc: 'Monitoring 142 policies & hospital event stream...' },
    { title: 'Simulating Event', desc: 'Firing medication verification exception in Ward 4B for PT-1042...' },
    { title: 'Policy Pulse™ Match', desc: 'Rule engine identifies POL-014 violation and raises High Risk alert...' },
    { title: 'Incident Creation', desc: 'Auto-generating Incident INC-2048 and assigning to Nurse Manager...' },
    { title: 'Corrective Action', desc: 'Nurse double-check performed, IV recalculation logged...' },
    { title: 'Incident Resolution', desc: 'Marking Incident resolved, zero harm verified, updating compliance analytics...' },
    { title: 'Audit Trail Complete', desc: 'Tamper-evident ledger recorded complete 90-sec lifecycle!' }
  ];

  const current = steps[judgeDemoStep - 1] || steps[0];
  const progressPercent = Math.min(100, Math.round((judgeDemoStep / steps.length) * 100));

  return (
    <div className="bg-[#151B2B] border-b border-cyan-500/40 px-4 py-2.5 shadow-2xl animate-fade-in sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 animate-pulse">
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-cyan-300 uppercase tracking-[0.2em] font-mono">
                JUDGE DEMO AUTOMATED WALK-THROUGH
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-200 border border-cyan-700 font-mono">
                Step {judgeDemoStep} of {steps.length}
              </span>
            </div>
            <p className="text-xs text-slate-200 font-medium mt-0.5">
              <span className="text-cyan-400 font-semibold">{current.title}:</span> {current.desc}
            </p>
          </div>
        </div>

        {/* Progress bar & Controls */}
        <div className="flex items-center gap-4">
          <div className="w-36 hidden sm:block">
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
              <span>Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-cyan-400 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>

          <button
            onClick={stopJudgeDemo}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs font-semibold transition-colors"
          >
            <Square className="w-3.5 h-3.5 fill-rose-300" /> Stop Demo
          </button>
        </div>
      </div>
    </div>
  );
};
