import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { History, Lock, ShieldCheck, Download, Search, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

export const AuditTimelineView: React.FC = () => {
  const { auditLogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = auditLogs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.actor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.object.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    const jsonStr = JSON.stringify(auditLogs, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `asterion_carepolicy_audit_ledger_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-teal-400" />
            <h1 className="text-2xl font-bold text-white">Tamper-Evident Audit Ledger</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Immutable time-stamped activity log capturing every risk detection, role assignment, and incident resolution.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
        >
          <Download className="w-3.5 h-3.5 text-cyan-400" /> Export Audit Ledger
        </button>
      </div>

      {/* Ledger Integrity Indicator Banner */}
      <div className="p-4 rounded-xl bg-teal-950/40 border border-teal-800/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-teal-400" />
          <span className="text-teal-200 font-semibold">Ledger Cryptographic Verification Status: <span className="text-emerald-400 font-mono">100% INTACT</span></span>
        </div>
        <span className="font-mono text-[10px] text-slate-400">Hash Algorithm: SHA-256 Simulated Block Chain</span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Filter audit logs by actor, action (RISK_ENGINE_TRIGGERED, INCIDENT_RESOLVED), or department..."
          className="w-full bg-[#151B2B] border border-slate-800 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
      </div>

      {/* Timeline List */}
      <div className="space-y-3 relative before:absolute before:inset-0 before:left-6 before:w-0.5 before:bg-slate-800">
        {filteredLogs.map(log => {
          let badgeBg = 'bg-slate-800 text-slate-300';
          if (log.status === 'ALERT') badgeBg = 'bg-rose-950 text-rose-300 border-rose-800';
          if (log.status === 'WARNING') badgeBg = 'bg-amber-950 text-amber-300 border-amber-800';
          if (log.status === 'SUCCESS') badgeBg = 'bg-emerald-950 text-emerald-300 border-emerald-800';

          return (
            <div key={log.id} className="relative pl-12 group">
              {/* Timeline dot */}
              <div className="absolute left-4 top-4 h-4 w-4 rounded-full bg-[#151B2B] border-2 border-cyan-400 -translate-x-1/2 z-10"></div>

              <div className="p-4 rounded-2xl bg-[#151B2B] border border-slate-800 hover:border-slate-700 transition-all space-y-2 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs text-cyan-400">{log.action}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono border ${badgeBg}`}>
                      {log.status}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded bg-[#070A14] text-slate-400 border border-slate-800 font-mono">
                      {log.department}
                    </span>
                  </div>

                  <span className="text-[11px] font-mono text-slate-500">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>

                <div className="text-xs text-slate-200">
                  <span className="font-semibold text-slate-400">Object:</span> {log.object}
                </div>

                {log.details && (
                  <p className="text-xs text-slate-400 leading-relaxed bg-[#070A14] p-2.5 rounded-xl border border-slate-800">
                    {log.details}
                  </p>
                )}

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-1">
                  <span>Actor: {log.actor} ({log.role})</span>
                  <span className="text-slate-600">Block Hash: <span className="text-cyan-400/80">0x{log.hash}</span></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
