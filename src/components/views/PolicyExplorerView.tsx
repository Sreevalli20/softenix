import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  History, 
  Send, 
  Building2, 
  ArrowLeft,
  PenTool,
  BellRing,
  Users,
  X
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';

export const PolicyExplorerView: React.FC = () => {
  const { 
    selectedPolicyForExplorer, 
    policies, 
    acknowledgePolicy, 
    broadcastPolicyAckReminder,
    setActiveTab,
    currentRole 
  } = useApp();

  const [isSignModalOpen, setIsSignModalOpen] = useState(false);
  const [staffName, setStaffName] = useState('Dr. Sarah Chen');
  const [agreed, setAgreed] = useState(false);

  const policy = selectedPolicyForExplorer || policies[0];

  const handleSignSubmit = () => {
    if (!agreed) return;
    acknowledgePolicy(policy.id, staffName, currentRole);
    setIsSignModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Back button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('policy-intel')}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Policy Directory
        </button>

        <div className="flex items-center gap-2">
          {policy.acknowledgementRate < 85 && (
            <button
              onClick={() => broadcastPolicyAckReminder(policy.id)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold transition-all shadow-md"
            >
              <BellRing className="w-3.5 h-3.5 text-amber-400" />
              <span>Broadcast Ack Reminder</span>
            </button>
          )}

          <button
            onClick={() => setIsSignModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-bold transition-all shadow-md"
          >
            <PenTool className="w-3.5 h-3.5 text-cyan-400" />
            <span>Sign & Acknowledge Policy ({policy.acknowledgementRate}%)</span>
          </button>
        </div>
      </div>

      {/* Policy Workspace Header Banner */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 shadow-2xl">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-sm font-bold text-cyan-400 bg-cyan-950 px-2.5 py-1 rounded border border-cyan-800">
                {policy.id}
              </span>
              <RiskBadge level={policy.riskLevel} />
              <span className="text-xs px-2 py-1 rounded font-mono bg-[#070A14] text-slate-300 border border-slate-800">
                Version {policy.version}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-white">{policy.name}</h1>
            <p className="text-xs text-slate-400 mt-1">
              Owner: <span className="text-slate-200">{policy.owner}</span> • Effective Date: <span className="text-slate-200">{policy.effectiveDate}</span>
            </p>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Acknowledgement Rate</span>
            <div className={`text-3xl font-extrabold font-mono mt-0.5 ${policy.acknowledgementRate < 85 ? 'text-amber-400' : 'text-cyan-400'}`}>
              {policy.acknowledgementRate}%
            </div>
            <span className="text-[10px] text-slate-500">Last Ack: {policy.lastAcknowledgement}</span>
          </div>
        </div>
      </div>

      {/* Low Acknowledgement Rate Alert Warning Banner */}
      {policy.acknowledgementRate < 85 && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/80 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-amber-300">Low Staff Acknowledgement Rate (&lt;85%): </span>
              <span className="text-slate-300">
                This policy requires mandatory sign-off from ward nurses and clinical staff.
              </span>
            </div>
          </div>
          <button
            onClick={() => broadcastPolicyAckReminder(policy.id)}
            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shrink-0"
          >
            Broadcast Reminder to Staff
          </button>
        </div>
      )}

      {/* Purpose & Rationale */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-2 shadow-lg">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold">Policy Purpose & Rationale</h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{policy.purpose}</p>
      </div>

      {/* Department Breakdown & Applicable Units */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-2 shadow-md md:col-span-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
            <Building2 className="w-4 h-4 text-cyan-400" /> Applicable Hospital Units:
          </div>
          <div className="flex flex-wrap gap-1.5">
            {policy.appliesTo.map(dept => (
              <span key={dept} className="px-3 py-1 rounded-xl bg-[#070A14] text-slate-200 text-xs border border-slate-800 font-medium">
                {dept}
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-2 shadow-md">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-cyan-400" /> Staff Ack Breakdown
            </span>
            <span className="text-[10px] font-mono text-cyan-400">{policy.acknowledgementRate}%</span>
          </div>
          <div className="space-y-1.5 text-[11px] text-slate-400">
            <div className="flex justify-between">
              <span>Nursing Staff:</span>
              <span className="text-emerald-400 font-mono">94%</span>
            </div>
            <div className="flex justify-between">
              <span>Pharmacy & Meds:</span>
              <span className="text-emerald-400 font-mono">98%</span>
            </div>
            <div className="flex justify-between">
              <span>Emergency / Triage:</span>
              <span className="text-amber-400 font-mono font-bold">82% (Low)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Grid: Required vs Prohibited */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Required Actions */}
        <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/50 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" /> Mandatory Standard Actions
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {policy.requiredActions.map((act, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="h-5 w-5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="leading-relaxed">{act}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prohibited Actions */}
        <div className="p-5 rounded-2xl bg-rose-950/20 border border-rose-900/50 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <XCircle className="w-5 h-5" /> Strictly Prohibited Actions
          </div>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {policy.prohibitedActions.map((act, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="h-5 w-5 rounded bg-rose-950 text-rose-400 border border-rose-800 text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5">
                  ✕
                </span>
                <span className="leading-relaxed">{act}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* What Changed? Version History Section */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <History className="w-5 h-5 text-cyan-400" /> "What Changed?" Version Differential Log
        </div>

        <div className="space-y-3">
          {policy.versionHistory.map(vh => (
            <div key={vh.version} className="p-4 rounded-xl bg-[#070A14] border border-slate-800 text-xs space-y-1">
              <div className="flex items-center justify-between text-slate-400 font-mono text-[11px]">
                <span className="font-bold text-cyan-400">Version {vh.version}</span>
                <span>{vh.date}</span>
              </div>
              <p className="text-slate-200 font-medium pt-1">{vh.changes}</p>
              <p className="text-[10px] text-slate-500">Author: {vh.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Digital Signature Modal */}
      {isSignModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-[#151B2B] border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold">{policy.id} Digital Signature</span>
                <h2 className="text-lg font-bold text-white mt-0.5">{policy.name}</h2>
              </div>
              <button onClick={() => setIsSignModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-400 block mb-1">Confirmation Statement:</span>
                I hereby sign and confirm that I have reviewed the requirements of policy {policy.id} ({policy.name}) and agree to enforce these standard operating guidelines.
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-semibold block">Staff Name & Credentials:</label>
                <input
                  type="text"
                  value={staffName}
                  onChange={e => setStaffName(e.target.value)}
                  className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/80 flex items-start gap-2">
                <input
                  type="checkbox"
                  id="agreedPolicyCheck"
                  checked={agreed}
                  onChange={e => setAgreed(e.target.checked)}
                  className="mt-1 rounded bg-[#070A14] border-slate-700 text-cyan-500 focus:ring-0"
                />
                <label htmlFor="agreedPolicyCheck" className="text-slate-300 cursor-pointer leading-tight">
                  I confirm digital signature for role: <span className="text-white font-bold">{currentRole}</span>.
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setIsSignModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#070A14] text-slate-300 hover:bg-slate-800 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                disabled={!agreed}
                onClick={handleSignSubmit}
                className={`px-5 py-2 rounded-xl font-bold text-xs transition-all ${
                  agreed
                    ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Submit Signature
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
