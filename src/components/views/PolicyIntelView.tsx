import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Search, 
  Filter, 
  FileText, 
  CheckCircle2, 
  ChevronRight, 
  Send, 
  AlertTriangle, 
  Shield, 
  PenTool, 
  BellRing,
  X
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { RoleBanner } from '../common/RoleBanner';
import { Policy } from '../../types';

export const PolicyIntelView: React.FC = () => {
  const { 
    policies, 
    setSelectedPolicyForExplorer, 
    setActiveTab, 
    acknowledgePolicy, 
    broadcastPolicyAckReminder,
    currentRole 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedRisk, setSelectedRisk] = useState<string>('ALL');
  const [ackFilter, setAckFilter] = useState<'ALL' | 'LOW' | 'PENDING'>('ALL');

  // Signature Modal State
  const [signingPolicy, setSigningPolicy] = useState<Policy | null>(null);
  const [staffNameInput, setStaffNameInput] = useState('Dr. Sarah Chen');
  const [confirmedCheck, setConfirmedCheck] = useState(false);

  const lowAckPolicies = policies.filter(p => p.acknowledgementRate < 85 || p.reviewStatus === 'Pending Acknowledgement');

  const departments = ['ALL', ...Array.from(new Set(policies.map(p => p.department)))];
  const riskLevels = ['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

  const filteredPolicies = policies.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesDept = selectedDept === 'ALL' || p.department === selectedDept;
    const matchesRisk = selectedRisk === 'ALL' || p.riskLevel === selectedRisk;

    let matchesAck = true;
    if (ackFilter === 'LOW') {
      matchesAck = p.acknowledgementRate < 85;
    } else if (ackFilter === 'PENDING') {
      matchesAck = p.reviewStatus === 'Pending Acknowledgement' || p.acknowledgementRate < 90;
    }

    return matchesSearch && matchesDept && matchesRisk && matchesAck;
  });

  const handleOpenSignModal = (policy: Policy, e: React.MouseEvent) => {
    e.stopPropagation();
    setSigningPolicy(policy);
    setConfirmedCheck(false);
  };

  const handleConfirmSign = () => {
    if (!signingPolicy || !confirmedCheck) return;
    acknowledgePolicy(signingPolicy.id, staffNameInput, currentRole);
    setSigningPolicy(null);
  };

  const handleBroadcastAllReminders = () => {
    lowAckPolicies.forEach(p => broadcastPolicyAckReminder(p.id));
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Role Adaptive Lens Banner */}
      <RoleBanner />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#151B2B] p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-cyan-400" /> Policy Intelligence Directory
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Central repository of hospital policies, version differentials, and real-time staff acknowledgement matrices.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {lowAckPolicies.length > 0 && (
            <button
              onClick={handleBroadcastAllReminders}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 text-xs font-semibold transition-all shadow-md"
            >
              <BellRing className="w-3.5 h-3.5 text-amber-400" />
              <span>Broadcast Reminders ({lowAckPolicies.length} Low Ack)</span>
            </button>
          )}

          <button
            onClick={() => {
              filteredPolicies.forEach(p => broadcastPolicyAckReminder(p.id));
            }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-xs font-semibold transition-colors"
          >
            <Send className="w-3.5 h-3.5 text-cyan-400" />
            <span>Request Bulk Acknowledgement</span>
          </button>
        </div>
      </div>

      {/* Low Acknowledgement Rate Alert Banner */}
      {lowAckPolicies.length > 0 && (
        <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-amber-300">Staff Acknowledgement Gap Alert: </span>
              <span className="text-slate-300">
                {lowAckPolicies.length} operational policies have an acknowledgement rate below 85% or are pending review.
              </span>
            </div>
          </div>
          <button
            onClick={() => setAckFilter('LOW')}
            className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shrink-0"
          >
            Filter Low Ack Policies ({lowAckPolicies.length})
          </button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search policies by keyword (medication, isolation, discharge, fall, surgical)..."
            className="w-full bg-[#070A14] border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Ack Rate Category Toggles */}
        <div className="flex items-center gap-1 bg-[#070A14] p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setAckFilter('ALL')}
            className={`px-3 py-1.5 rounded-lg transition-colors text-[11px] font-medium ${
              ackFilter === 'ALL' ? 'bg-cyan-950 text-cyan-300 font-bold border border-cyan-800' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Policies ({policies.length})
          </button>
          <button
            onClick={() => setAckFilter('LOW')}
            className={`px-3 py-1.5 rounded-lg transition-colors text-[11px] font-medium flex items-center gap-1 ${
              ackFilter === 'LOW' ? 'bg-amber-950 text-amber-300 font-bold border border-amber-800' : 'text-slate-400 hover:text-white'
            }`}
          >
            <span>Low Ack (&lt;85%)</span>
            {lowAckPolicies.length > 0 && (
              <span className="h-4 min-w-4 px-1 rounded-full bg-amber-500 text-slate-950 text-[10px] font-bold font-mono">
                {lowAckPolicies.length}
              </span>
            )}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 bg-[#070A14] px-3 py-1.5 rounded-xl border border-slate-800 text-slate-400">
            <Filter className="w-3.5 h-3.5 text-cyan-400" /> Dept:
            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="bg-transparent text-white focus:outline-none font-medium"
            >
              {departments.map(d => (
                <option key={d} value={d} className="bg-[#151B2B]">{d}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 bg-[#070A14] px-3 py-1.5 rounded-xl border border-slate-800 text-slate-400">
            Risk:
            <select
              value={selectedRisk}
              onChange={e => setSelectedRisk(e.target.value)}
              className="bg-transparent text-white focus:outline-none font-medium"
            >
              {riskLevels.map(r => (
                <option key={r} value={r} className="bg-[#151B2B]">{r}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Policy Table */}
      <div className="rounded-2xl bg-[#151B2B] border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#070A14] border-b border-slate-800 text-slate-400 font-mono text-[11px] uppercase tracking-[0.15em]">
                <th className="p-3.5 pl-4">Policy ID</th>
                <th className="p-3.5">Policy Title</th>
                <th className="p-3.5">Department</th>
                <th className="p-3.5">Version</th>
                <th className="p-3.5">Risk Level</th>
                <th className="p-3.5">Ack Rate</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 pr-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredPolicies.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-500">
                    No matching policies found for filter criteria. Try clearing filters.
                  </td>
                </tr>
              ) : (
                filteredPolicies.map(policy => (
                  <tr
                    key={policy.id}
                    onClick={() => {
                      setSelectedPolicyForExplorer(policy);
                      setActiveTab('policy-explorer');
                    }}
                    className={`hover:bg-slate-800/50 transition-colors cursor-pointer group ${
                      policy.acknowledgementRate < 85 ? 'bg-amber-950/10' : ''
                    }`}
                  >
                    <td className="p-3.5 pl-4 font-mono font-bold text-cyan-400">{policy.id}</td>
                    <td className="p-3.5 font-medium text-white group-hover:text-cyan-300">
                      <div>{policy.name}</div>
                      <span className="text-[10px] text-slate-500 font-mono">Owner: {policy.owner}</span>
                    </td>
                    <td className="p-3.5 text-slate-300">{policy.department}</td>
                    <td className="p-3.5 font-mono text-slate-400">{policy.version}</td>
                    <td className="p-3.5">
                      <RiskBadge level={policy.riskLevel} size="sm" />
                    </td>
                    <td className="p-3.5">
                      <div className="w-28">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1">
                          <span className={policy.acknowledgementRate < 85 ? 'text-amber-400 font-bold' : ''}>
                            {policy.acknowledgementRate}%
                          </span>
                          {policy.acknowledgementRate < 85 && (
                            <span className="text-[9px] text-amber-400 font-bold">LOW</span>
                          )}
                        </div>
                        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              policy.acknowledgementRate >= 92 
                                ? 'bg-emerald-400' 
                                : policy.acknowledgementRate >= 85 
                                  ? 'bg-amber-400' 
                                  : 'bg-rose-500'
                            }`}
                            style={{ width: `${policy.acknowledgementRate}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${
                        policy.reviewStatus === 'Pending Acknowledgement'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}>
                        {policy.reviewStatus}
                      </span>
                    </td>
                    <td className="p-3.5 pr-4 text-right">
                      <div className="flex items-center justify-end gap-1.5" onClick={e => e.stopPropagation()}>
                        <button
                          onClick={(e) => handleOpenSignModal(policy, e)}
                          className="px-2.5 py-1 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-800 text-[11px] font-bold flex items-center gap-1 transition-colors"
                        >
                          <PenTool className="w-3 h-3" /> Sign & Ack
                        </button>
                        {policy.acknowledgementRate < 85 && (
                          <button
                            onClick={() => broadcastPolicyAckReminder(policy.id)}
                            title="Send reminder to staff"
                            className="p-1 rounded-lg bg-amber-950 hover:bg-amber-900 text-amber-300 border border-amber-800"
                          >
                            <BellRing className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 inline-block ml-1" />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Policy Signature Modal */}
      {signingPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg bg-[#151B2B] border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-cyan-400 font-bold">{signingPolicy.id} Digital Signature</span>
                <h2 className="text-lg font-bold text-white mt-0.5">{signingPolicy.name}</h2>
                <p className="text-xs text-slate-400 mt-0.5">Department: {signingPolicy.department} • Version: {signingPolicy.version}</p>
              </div>
              <button 
                onClick={() => setSigningPolicy(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 text-xs text-slate-300 leading-relaxed">
                <span className="font-bold text-cyan-400 block mb-1">Policy Rationale:</span>
                {signingPolicy.purpose}
              </div>

              <div className="space-y-1.5 text-xs">
                <label className="text-slate-400 font-semibold block">Staff Member Name & ID:</label>
                <input
                  type="text"
                  value={staffNameInput}
                  onChange={e => setStaffNameInput(e.target.value)}
                  className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-800/80 flex items-start gap-2 text-xs">
                <input
                  type="checkbox"
                  id="confirmPolicyCheck"
                  checked={confirmedCheck}
                  onChange={e => setConfirmedCheck(e.target.checked)}
                  className="mt-1 rounded bg-[#070A14] border-slate-700 text-cyan-500 focus:ring-0"
                />
                <label htmlFor="confirmPolicyCheck" className="text-slate-300 cursor-pointer leading-tight">
                  I confirm I have read, understood, and agree to adhere strictly to the mandatory requirements and protocols of <span className="text-white font-bold">{signingPolicy.name}</span>.
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setSigningPolicy(null)}
                className="px-4 py-2 rounded-xl bg-[#070A14] text-slate-300 hover:bg-slate-800 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                disabled={!confirmedCheck}
                onClick={handleConfirmSign}
                className={`px-5 py-2 rounded-xl font-bold text-xs transition-all ${
                  confirmedCheck
                    ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                Submit Digital Signature & ACK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
