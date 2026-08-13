import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  Activity, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Cpu, 
  Lock, 
  FileCheck2,
  TrendingUp,
  AlertTriangle,
  Play
} from 'lucide-react';

export const LandingView: React.FC = () => {
  const { setActiveTab, startJudgeDemo } = useApp();

  return (
    <div className="space-y-12 py-6 max-w-6xl mx-auto animate-fade-in">
      {/* Hero Header */}
      <div className="text-center space-y-6 pt-6">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-800/80 text-cyan-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>CarePolicy AI • Asterion Command Center</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Hospital policies shouldn't <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400">
            sit in PDFs.
          </span>
        </h1>

        <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          CarePolicy AI converts hundreds of clinical policies into an active, real-time operational intelligence layer — automatically detecting risks, recommending actions, and logging tamper-evident audit trails.
        </p>

        {/* Action CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => setActiveTab('command-center')}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-sm shadow-xl shadow-cyan-500/25 hover:brightness-110 active:scale-98 transition-all"
          >
            <Activity className="w-4 h-4 text-slate-950" />
            <span>Enter Command Center</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>

          <button
            onClick={startJudgeDemo}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm transition-all hover:bg-slate-800"
          >
            <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            <span>Run 90-sec Judge Demo</span>
          </button>
        </div>
      </div>

      {/* Process Architecture Diagram */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="text-center mb-6">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold">
            REAL-TIME OPERATIONAL PIPELINE
          </span>
          <h3 className="text-lg font-bold text-white mt-1">From Document to Enforced Clinical Standard</h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
          {[
            { step: '01', title: 'POLICY', desc: 'Convert PDFs to rules', icon: FileCheck2, color: 'text-cyan-400 border-cyan-800/80 bg-cyan-950/40' },
            { step: '02', title: 'EVENT', desc: 'Simulated EHR streams', icon: RadioIcon, color: 'text-indigo-400 border-indigo-800/80 bg-indigo-950/40' },
            { step: '03', title: 'RISK DETECTION', desc: 'Policy Pulse™ rules', icon: ShieldAlert, color: 'text-rose-400 border-rose-800/80 bg-rose-950/40' },
            { step: '04', title: 'RECOMMENDATION', desc: '5-Right & escalation', icon: Cpu, color: 'text-amber-400 border-amber-800/80 bg-amber-950/40' },
            { step: '05', title: 'ACTION', desc: 'Incident workflow', icon: CheckCircle2, color: 'text-emerald-400 border-emerald-800/80 bg-emerald-950/40' },
            { step: '06', title: 'AUDIT TRAIL', desc: 'Tamper-proof ledger', icon: Lock, color: 'text-teal-400 border-teal-800/80 bg-teal-950/40' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className={`p-4 rounded-xl border ${item.color} flex flex-col items-center justify-between transition-transform hover:-translate-y-1`}>
                <span className="text-[10px] font-mono text-slate-500 font-bold mb-2">{item.step}</span>
                <Icon className="w-6 h-6 mb-2" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Key Feature Pillars */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-lg">
          <div className="h-10 w-10 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/80 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Policy Pulse™ Centerpiece</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Continuously evaluates hospital events against 140+ active policies. Instantly highlights high-risk exceptions before harm occurs.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-lg">
          <div className="h-10 w-10 rounded-xl bg-amber-950 text-amber-400 border border-amber-800/80 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Deterministic Rule Engine</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Powered by a standalone JavaScript engine. Analyzes operational scenarios locally with zero external API dependencies or latency.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-lg">
          <div className="h-10 w-10 rounded-xl bg-teal-950 text-teal-400 border border-teal-800/80 flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-white">Tamper-Proof Audit Trail</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Every risk detection, role assignment, and incident resolution is logged with a simulated cryptographic hash for JCI accreditation readiness.
          </p>
        </div>
      </div>

      {/* Impact Comparison Table */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 shadow-xl">
        <h3 className="text-base font-bold text-white mb-4 text-center">Transforming Hospital Operations</h3>
        <div className="grid md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
              <AlertTriangle className="w-4 h-4" /> Before CarePolicy AI
            </div>
            <ul className="space-y-2 text-slate-400 list-disc list-inside">
              <li>Policies buried in 200-page PDF binders</li>
              <li>Manual verbal checks causing discharge delays</li>
              <li>Fragmented incident reporting across physical logbooks</li>
              <li>Delayed isolation tagging leading to exposure clusters</li>
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/40 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" /> With CarePolicy AI
            </div>
            <ul className="space-y-2 text-slate-300 list-disc list-inside">
              <li>Instant keyword & rule matching in milliseconds</li>
              <li>Real-time Policy Pulse™ alerts directly to ward charge nurses</li>
              <li>Unified lifecycle tracking from detection to resolution</li>
              <li>Automated compliance analytics & acknowledgement logs</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

function RadioIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a6 6 0 100-12 6 6 0 000 12z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12a8 8 0 10-16 0" />
    </svg>
  );
}
