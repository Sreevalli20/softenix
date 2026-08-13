import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  AlertCircle, 
  CheckCircle2, 
  Plus, 
  Filter, 
  Search, 
  UserCheck, 
  ArrowRight, 
  Clock, 
  Check, 
  ShieldAlert,
  FileCheck2
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { Incident, IncidentStatus } from '../../types';

export const IncidentWorkspaceView: React.FC = () => {
  const { 
    incidents, 
    updateIncidentStatus, 
    createNewIncident, 
    selectedIncidentForWorkspace, 
    setSelectedIncidentForWorkspace 
  } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newDept, setNewDept] = useState('Ward 4B');
  const [newEventType, setNewEventType] = useState('Medication Administration Variance');
  const [newDesc, setNewDesc] = useState('');

  const statuses: IncidentStatus[] = ['Open', 'Investigating', 'Action Required', 'Resolved', 'Closed'];

  const filteredIncidents = incidents.filter(i => {
    return statusFilter === 'ALL' || i.status === statusFilter;
  });

  const activeIncident = selectedIncidentForWorkspace || filteredIncidents[0] || incidents[0];

  const handleStageAdvance = (incId: string, currentStatus: IncidentStatus) => {
    let nextStatus: IncidentStatus = 'Investigating';
    if (currentStatus === 'Open') nextStatus = 'Investigating';
    else if (currentStatus === 'Investigating') nextStatus = 'Action Required';
    else if (currentStatus === 'Action Required') nextStatus = 'Resolved';
    else if (currentStatus === 'Resolved') nextStatus = 'Closed';

    updateIncidentStatus(
      incId, 
      nextStatus, 
      `Advanced to ${nextStatus} stage by operations team.`,
      `Corrective action verified under hospital policy.`
    );
  };

  const handleManualCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesc.trim()) return;

    const created = createNewIncident({
      department: newDept,
      eventType: newEventType,
      severity: 'HIGH',
      description: newDesc
    });

    setSelectedIncidentForWorkspace(created);
    setNewDesc('');
    setIsCreateModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-amber-400" /> Clinical Incident Workspace
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track policy exceptions from initial detection to root cause analysis and final verified closure.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
        >
          <Plus className="w-4 h-4" /> Create Incident
        </button>
      </div>

      {/* Lifecycle Workflow Pipeline Visualization */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 shadow-xl overflow-x-auto">
        <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-3 font-semibold">
          Standard Policy Exception Resolution Pipeline
        </div>
        <div className="flex items-center justify-between min-w-[600px] gap-2 text-center text-xs font-mono">
          {[
            { label: 'DETECTED', desc: 'Policy Pulse Trigger', color: 'border-rose-800 bg-rose-950/40 text-rose-300' },
            { label: 'TRIAGED', desc: 'Severity Assessed', color: 'border-amber-800 bg-amber-950/40 text-amber-300' },
            { label: 'ASSIGNED', desc: 'Owner Appointed', color: 'border-cyan-800 bg-cyan-950/40 text-cyan-300' },
            { label: 'CORRECTIVE ACTION', desc: 'Protocol Enforced', color: 'border-indigo-800 bg-indigo-950/40 text-indigo-300' },
            { label: 'VERIFIED', desc: 'Root Cause RCA', color: 'border-teal-800 bg-teal-950/40 text-teal-300' },
            { label: 'CLOSED', desc: 'Audit Logged', color: 'border-emerald-800 bg-emerald-950/40 text-emerald-300' },
          ].map((stage, idx, arr) => (
            <React.Fragment key={stage.label}>
              <div className={`p-2.5 rounded-xl border ${stage.color} flex-1`}>
                <div className="font-bold text-[11px]">{stage.label}</div>
                <div className="text-[9px] text-slate-400 mt-0.5">{stage.desc}</div>
              </div>
              {idx < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Workspace Split: Incident List & Detail Inspector */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: List with Filter */}
        <div className="space-y-3">
          <div className="flex items-center justify-between p-2 rounded-xl bg-[#151B2B] border border-slate-800">
            <span className="text-xs font-mono text-slate-400 pl-2">Filter Status:</span>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-[#070A14] text-xs text-white px-2 py-1 rounded border border-slate-800 focus:outline-none font-mono"
            >
              <option value="ALL">All Statuses ({incidents.length})</option>
              {statuses.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            {filteredIncidents.map(inc => {
              const isSelected = activeIncident && activeIncident.id === inc.id;
              return (
                <div
                  key={inc.id}
                  onClick={() => setSelectedIncidentForWorkspace(inc)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected 
                      ? 'bg-[#1E2638] border-amber-500/80 shadow-lg' 
                      : 'bg-[#151B2B] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-amber-400">{inc.id}</span>
                    <RiskBadge level={inc.severity} size="sm" />
                  </div>
                  <h4 className="text-xs font-semibold text-white truncate">{inc.eventType}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{inc.department}</p>
                  
                  <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono pt-2 border-t border-slate-800">
                    <span className="text-slate-500">{inc.assignedOwner}</span>
                    <span className="px-2 py-0.5 rounded bg-[#070A14] text-slate-300 border border-slate-800">{inc.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Active Incident Details & Workflow Inspector */}
        <div className="lg:col-span-2">
          {activeIncident ? (
            <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-5 shadow-2xl">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950 px-2 py-0.5 rounded border border-amber-800">
                      {activeIncident.id}
                    </span>
                    <RiskBadge level={activeIncident.severity} />
                    <span className="text-xs px-2.5 py-0.5 rounded-full font-mono bg-cyan-950 text-cyan-300 border border-cyan-800">
                      Status: {activeIncident.status}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">{activeIncident.eventType}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Unit: <span className="text-slate-200">{activeIncident.department}</span> • Owner: <span className="text-slate-200">{activeIncident.assignedOwner}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {activeIncident.status !== 'Closed' && (
                    <button
                      onClick={() => handleStageAdvance(activeIncident.id, activeIncident.status)}
                      className="px-3.5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5"
                    >
                      <span>Advance Stage →</span>
                    </button>
                  )}
                  {activeIncident.status !== 'Resolved' && activeIncident.status !== 'Closed' && (
                    <button
                      onClick={() => updateIncidentStatus(activeIncident.id, 'Resolved', 'Verified by clinical director', 'Full protocol enforced.')}
                      className="px-3.5 py-2 rounded-xl bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-xs font-bold transition-colors flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Resolve
                    </button>
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold">Incident Description</span>
                <p className="text-xs text-slate-200 leading-relaxed p-3.5 rounded-xl bg-[#070A14] border border-slate-800">
                  {activeIncident.description}
                </p>
              </div>

              {/* Related Policy */}
              <div className="p-3.5 rounded-xl bg-cyan-950/30 border border-cyan-800/60 text-xs space-y-1">
                <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Policy Standard Governed: {activeIncident.relatedPolicyName} ({activeIncident.relatedPolicyId})
                </span>
                <p className="text-slate-300">Requires dual verification, EMR MAR digital signature, and post-event vital monitoring.</p>
              </div>

              {/* Corrective Action & Resolution Notes */}
              <div className="space-y-3 pt-2">
                <div>
                  <span className="text-xs font-semibold text-slate-300 block mb-1">Corrective Action Taken:</span>
                  <p className="text-xs text-slate-300 p-3.5 rounded-xl bg-[#070A14] border border-slate-800">
                    {activeIncident.correctiveAction || 'Investigating variance with unit supervisor.'}
                  </p>
                </div>

                {activeIncident.resolutionNotes && (
                  <div>
                    <span className="text-xs font-semibold text-emerald-400 block mb-1">Resolution & RCA Summary:</span>
                    <p className="text-xs text-slate-300 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-900/60">
                      {activeIncident.resolutionNotes}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Tamper-Proof Audit Entries: {activeIncident.auditTrailCount}</span>
                <span>Created: {new Date(activeIncident.createdAt).toLocaleString()}</span>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 bg-[#151B2B] border border-slate-800 rounded-2xl">
              Select an incident to view details.
            </div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <form onSubmit={handleManualCreate} className="w-full max-w-lg bg-[#151B2B] border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Create Policy Incident Report</h3>
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 block mb-1">Department</label>
                <select value={newDept} onChange={e => setNewDept(e.target.value)} className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-2.5 text-white">
                  <option value="Ward 4B">Ward 4B</option>
                  <option value="Emergency Department">Emergency Department</option>
                  <option value="Intensive Care Unit (ICU)">ICU</option>
                  <option value="Surgery & OT">Surgery & OT</option>
                </select>
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Incident Event Type</label>
                <input
                  type="text"
                  value={newEventType}
                  onChange={e => setNewEventType(e.target.value)}
                  className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-2.5 text-white"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">Description</label>
                <textarea
                  rows={3}
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="Describe the clinical policy exception observed..."
                  className="w-full bg-[#070A14] border border-slate-800 rounded-xl p-2.5 text-white placeholder-slate-500"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs">Cancel</button>
              <button type="submit" className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs">Log Incident</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
