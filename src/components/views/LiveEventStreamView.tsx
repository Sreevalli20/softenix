import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Zap, 
  AlertTriangle, 
  ShieldAlert, 
  Radio, 
  Plus, 
  CheckCircle2, 
  Send,
  Sparkles,
  Search,
  Check
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { generateEventFromSimulatorType } from '../../engine/policyEngine';

export const LiveEventStreamView: React.FC = () => {
  const { 
    events, 
    addEvent, 
    resolveEvent, 
    createIncidentFromEvent, 
    setSelectedIncidentForWorkspace, 
    setActiveTab 
  } = useApp();

  const [customText, setCustomText] = useState('');
  const [lastGeneratedEvent, setLastGeneratedEvent] = useState<any | null>(null);

  const handleSimulate = (type: 'Medication' | 'Isolation' | 'Discharge' | 'FallRisk' | 'Surgery' | 'Emergency' | 'Custom') => {
    const newEvt = generateEventFromSimulatorType(type, customText);
    addEvent(newEvt);
    setLastGeneratedEvent(newEvt);
    if (type === 'Custom') setCustomText('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-cyan-400 animate-pulse" />
            <h1 className="text-2xl font-bold text-white">Hospital Event Simulator</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate real-time clinical exceptions and watch Policy Pulse™ match rules, calculate risk, and recommend operational workflows in real-time.
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
          Judge Interactive Simulator
        </span>
      </div>

      {/* Simulator Trigger Panel */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" /> Trigger Simulated Hospital Event
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          <button
            onClick={() => handleSimulate('Medication')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 text-left transition-all group"
          >
            <Zap className="w-5 h-5 text-amber-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Medication Event</div>
            <p className="text-[10px] text-slate-500 mt-0.5">Unverified Heparin IV</p>
          </button>

          <button
            onClick={() => handleSimulate('Isolation')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-rose-500/50 text-left transition-all group"
          >
            <AlertTriangle className="w-5 h-5 text-rose-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Isolation Event</div>
            <p className="text-[10px] text-slate-500 mt-0.5">Airborne Tag Delay</p>
          </button>

          <button
            onClick={() => handleSimulate('Discharge')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 text-left transition-all group"
          >
            <Radio className="w-5 h-5 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Discharge Event</div>
            <p className="text-[10px] text-slate-500 mt-0.5">Med Reconciliation Gap</p>
          </button>

          <button
            onClick={() => handleSimulate('FallRisk')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-orange-500/50 text-left transition-all group"
          >
            <ShieldAlert className="w-5 h-5 text-orange-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Fall Risk Event</div>
            <p className="text-[10px] text-slate-500 mt-0.5">Morse Score Spike</p>
          </button>

          <button
            onClick={() => handleSimulate('Surgery')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-purple-500/50 text-left transition-all group"
          >
            <Radio className="w-5 h-5 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">Surgery Event</div>
            <p className="text-[10px] text-slate-500 mt-0.5">Timeout Mark Missing</p>
          </button>

          <button
            onClick={() => handleSimulate('Emergency')}
            className="p-3.5 rounded-xl bg-[#070A14] hover:bg-slate-800 border border-slate-800 hover:border-rose-500/50 text-left transition-all group"
          >
            <Zap className="w-5 h-5 text-rose-500 mb-2 group-hover:scale-110 transition-transform" />
            <div className="text-xs font-bold text-white">RRT Escalation</div>
            <p className="text-[10px] text-slate-500 mt-0.5">NEWS2 Vital Spike</p>
          </button>
        </div>

        {/* Custom Scenario Generator Input */}
        <div className="pt-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              placeholder="Or type custom event e.g. 'Patient in Ward 2C refused wristband verification during transfer'..."
              className="flex-1 bg-[#070A14] border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
            <button
              onClick={() => handleSimulate('Custom')}
              disabled={!customText.trim()}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold text-xs transition-colors flex items-center gap-1.5 shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Fire Scenario
            </button>
          </div>
        </div>
      </div>

      {/* Last Processed Result Box */}
      {lastGeneratedEvent && (
        <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-[#151B2B] to-[#151B2B] border border-rose-500/40 shadow-2xl animate-fade-in space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RiskBadge level={lastGeneratedEvent.riskLevel} showPulse />
              <span className="font-mono text-xs font-bold text-white uppercase">
                POLICY PULSE MATCH RESULT: {lastGeneratedEvent.eventType}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">Just Now</span>
          </div>

          <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 text-xs space-y-1.5">
            <div className="text-cyan-300 font-semibold">Matched Policy: {lastGeneratedEvent.policyName} ({lastGeneratedEvent.policyId})</div>
            <p className="text-slate-300"><span className="text-slate-400 font-medium">Risk Reason:</span> {lastGeneratedEvent.reason}</p>
            <p className="text-emerald-400 font-medium"><span className="text-slate-400 font-medium">Action:</span> {lastGeneratedEvent.recommendedAction}</p>
          </div>
        </div>
      )}

      {/* Stream List */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400" /> Active Hospital Events ({events.length})
        </h3>

        {events.map(evt => (
          <div 
            key={evt.id}
            className={`p-4 rounded-2xl border transition-all ${
              evt.status === 'ACTIVE' 
                ? evt.riskLevel === 'CRITICAL' 
                  ? 'bg-rose-950/20 border-rose-800/80' 
                  : 'bg-[#151B2B] border-slate-800'
                : 'bg-[#151B2B]/60 border-slate-800/50 opacity-70'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RiskBadge level={evt.riskLevel} size="sm" showPulse={evt.status === 'ACTIVE'} />
                <span className="font-mono text-xs font-bold text-white">{evt.eventType}</span>
                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                  {evt.department}
                </span>
                {evt.patientId && (
                  <span className="text-[10px] font-mono text-slate-400 bg-[#070A14] px-1.5 py-0.5 rounded">
                    {evt.patientId}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-mono text-slate-500">{evt.timeAgo}</span>
            </div>

            <p className="text-xs text-slate-300 mt-2">{evt.description}</p>

            <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
              <span className="text-[11px] text-slate-500 font-mono">Location: {evt.location}</span>
              <div className="flex items-center gap-2">
                {evt.status === 'ACTIVE' ? (
                  <>
                    <button
                      onClick={() => {
                        const inc = createIncidentFromEvent(evt);
                        setSelectedIncidentForWorkspace(inc);
                        setActiveTab('incident-workspace');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-amber-950 hover:bg-amber-900 text-amber-300 border border-amber-800 text-[11px] font-semibold"
                    >
                      Create Incident
                    </button>
                    <button
                      onClick={() => resolveEvent(evt.id)}
                      className="px-2.5 py-1 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-[11px] font-semibold flex items-center gap-1"
                    >
                      <Check className="w-3 h-3" /> Mark Resolved
                    </button>
                  </>
                ) : (
                  <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> RESOLVED
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
