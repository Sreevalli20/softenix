import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Activity, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building2, 
  ArrowUpRight, 
  Zap, 
  FileText,
  Radio,
  Play,
  Check
} from 'lucide-react';
import { RiskBadge } from '../common/RiskBadge';
import { RoleBanner } from '../common/RoleBanner';
import { generateEventFromSimulatorType } from '../../engine/policyEngine';

export const CommandCenterView: React.FC = () => {
  const { 
    events, 
    policies, 
    departments, 
    incidents, 
    setActiveTab, 
    addEvent, 
    resolveEvent,
    createIncidentFromEvent,
    setSelectedIncidentForWorkspace
  } = useApp();

  const activeEvents = events.filter(e => e.status === 'ACTIVE');
  const criticalEventsCount = events.filter(e => e.riskLevel === 'CRITICAL' && e.status === 'ACTIVE').length;
  const highEventsCount = events.filter(e => e.riskLevel === 'HIGH' && e.status === 'ACTIVE').length;

  const handleQuickTrigger = (type: 'Medication' | 'Isolation' | 'Discharge') => {
    const newEvt = generateEventFromSimulatorType(type);
    addEvent(newEvt);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Role Banner */}
      <RoleBanner />

      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#151B2B] p-6 rounded-2xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest">
              ● SYSTEM OPERATIONAL
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Good evening, Operations Team</h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Real-time policy compliance and patient-safety command center at Asterion General Hospital.
          </p>
        </div>

        {/* Quick Simulator Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleQuickTrigger('Medication')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#070A14] hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-medium transition-colors"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Med Event</span>
          </button>
          <button
            onClick={() => handleQuickTrigger('Isolation')}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#070A14] hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-medium transition-colors"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>Isolation Event</span>
          </button>
          <button
            onClick={() => setActiveTab('policy-simulator')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 border border-cyan-700/80 text-xs font-bold transition-colors"
          >
            <Activity className="w-3.5 h-3.5 text-cyan-400" />
            <span>Policy Simulator</span>
          </button>
        </div>
      </div>

      {/* POLICY PULSE™ CENTERPIECE */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 shadow-2xl relative overflow-hidden">
        {/* Glowing pulse ring background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/90 text-cyan-300 border border-cyan-700/80 text-xs font-mono font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              Policy Pulse™ Engine Active
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Real-Time Hospital Compliance Sentinel</h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Continuously screening clinical workflows against hospital safety protocols. 
              Automatically matching events, calculating risk levels, and recommending standard operating procedures.
            </p>
          </div>

          {/* Animated Central Pulse Visualizer Card */}
          <div className="flex items-center gap-4 bg-[#070A14] p-4 rounded-xl border border-slate-800 shrink-0 shadow-inner">
            <div className="relative flex items-center justify-center h-16 w-16 rounded-full bg-cyan-950 border border-cyan-500/50 shadow-inner">
              <div className="absolute inset-0 rounded-full border border-cyan-400 animate-ping opacity-30"></div>
              <Activity className="w-8 h-8 text-cyan-400" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Overall Compliance</span>
              <div className="text-3xl font-extrabold text-white font-mono">97.8%</div>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                +0.4% from last shift
              </span>
            </div>
          </div>
        </div>

        {/* 5 Key Metric Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6">
          <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Monitored Policies</span>
            <div className="text-2xl font-bold text-white font-mono mt-1">142</div>
            <span className="text-[10px] text-slate-500">Active in database</span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Active Risks</span>
            <div className="text-2xl font-bold text-amber-400 font-mono mt-1">{activeEvents.length}</div>
            <span className="text-[10px] text-amber-400/80">Requires verification</span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Critical Events</span>
            <div className="text-2xl font-bold text-rose-400 font-mono mt-1">{criticalEventsCount}</div>
            <span className="text-[10px] text-rose-400/80">Immediate action</span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800">
            <span className="text-[11px] text-slate-400 font-medium">Pending Ack</span>
            <div className="text-2xl font-bold text-cyan-400 font-mono mt-1">14</div>
            <span className="text-[10px] text-slate-500">Staff sign-offs needed</span>
          </div>

          <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800 col-span-2 sm:col-span-1">
            <span className="text-[11px] text-slate-400 font-medium">Open Incidents</span>
            <div className="text-2xl font-bold text-indigo-400 font-mono mt-1">{incidents.filter(i => i.status !== 'Closed').length}</div>
            <span className="text-[10px] text-indigo-400/80">Under investigation</span>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Live Activity Feed & Risk Radar */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column: Live Hospital Activity Stream */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <h3 className="text-base font-bold text-white">Live Hospital Activity Stream</h3>
            </div>
            <button
              onClick={() => setActiveTab('event-stream')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium flex items-center gap-1"
            >
              Event Simulator Workspace →
            </button>
          </div>

          <div className="space-y-3">
            {events.slice(0, 5).map(evt => (
              <div 
                key={evt.id}
                className={`p-4 rounded-xl border transition-all ${
                  evt.status === 'ACTIVE' 
                    ? evt.riskLevel === 'CRITICAL' 
                      ? 'bg-rose-950/30 border-rose-800/80' 
                      : evt.riskLevel === 'HIGH'
                        ? 'bg-amber-950/30 border-amber-800/80'
                        : 'bg-[#151B2B] border-slate-800'
                    : 'bg-[#151B2B]/60 border-slate-800/60 opacity-75'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <RiskBadge level={evt.riskLevel} size="sm" showPulse={evt.status === 'ACTIVE'} />
                    <span className="font-mono text-xs font-semibold text-white">{evt.eventType}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-[#070A14] text-slate-400 border border-slate-800">
                      {evt.department}
                    </span>
                    {evt.patientId && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
                        {evt.patientId}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{evt.timeAgo}</span>
                </div>

                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{evt.description}</p>

                {evt.reason && (
                  <div className="mt-2.5 p-2.5 rounded-lg bg-[#070A14] border border-slate-800 text-xs space-y-1">
                    <div className="text-slate-400 font-semibold flex items-center gap-1">
                      <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
                      Policy Matched: <span className="text-cyan-300">{evt.policyName} ({evt.policyId})</span>
                    </div>
                    <p className="text-slate-300 font-medium">Recommended: {evt.recommendedAction}</p>
                  </div>
                )}

                {/* Event Action Toolbar */}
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
                          className="px-2.5 py-1 rounded-lg bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800 text-[11px] font-semibold transition-colors"
                        >
                          Create Incident
                        </button>
                        <button
                          onClick={() => resolveEvent(evt.id)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-800 text-[11px] font-semibold transition-colors flex items-center gap-1"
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

        {/* Right Column: Risk Radar Overview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-cyan-400" /> Department Risk Radar
            </h3>
            <button 
              onClick={() => setActiveTab('risk-compliance')}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-medium"
            >
              Detailed Radar →
            </button>
          </div>

          <div className="space-y-2.5">
            {departments.slice(0, 5).map(dept => {
              let scoreBg = 'bg-emerald-950 text-emerald-400 border-emerald-800';
              if (dept.riskScore > 75) scoreBg = 'bg-rose-950 text-rose-400 border-rose-800 font-bold';
              else if (dept.riskScore > 50) scoreBg = 'bg-amber-950 text-amber-400 border-amber-800';

              return (
                <div 
                  key={dept.id}
                  onClick={() => setActiveTab('risk-compliance')}
                  className="p-3.5 rounded-xl bg-[#151B2B] border border-slate-800 hover:border-slate-700 transition-all cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-semibold text-white">{dept.name}</h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">{dept.topRiskCategory}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded font-mono border ${scoreBg}`}>
                      Risk {dept.riskScore}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Operational Compliance Disclaimer Banner */}
          <div className="p-4 rounded-xl bg-[#151B2B] border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            <span className="font-semibold text-cyan-400 block mb-0.5">Operational Guidance Standard</span>
            Recommendations generated by CarePolicy AI represent hospital standard operating procedures and risk mitigation protocols — not clinical diagnosis or medical treatment advice.
          </div>
        </div>
      </div>
    </div>
  );
};
