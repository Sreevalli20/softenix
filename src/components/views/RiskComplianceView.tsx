import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Building2, 
  ShieldAlert, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  CheckCircle2, 
  User, 
  MapPin,
  AlertTriangle,
  FileText,
  Activity,
  ChevronRight,
  Shield,
  X,
  ExternalLink
} from 'lucide-react';
import { DepartmentRisk } from '../../types';
import { RiskBadge } from '../common/RiskBadge';
import { RoleBanner } from '../common/RoleBanner';

export const RiskComplianceView: React.FC = () => {
  const { 
    departments, 
    events, 
    incidents, 
    policies,
    setSelectedIncidentForWorkspace, 
    setSelectedPolicyForExplorer,
    setActiveTab 
  } = useApp();

  const [selectedDept, setSelectedDept] = useState<DepartmentRisk | null>(null);

  // Filter events, incidents, policies for the selected department drill-down
  const deptEvents = selectedDept 
    ? events.filter(e => e.department.toLowerCase().includes(selectedDept.name.toLowerCase()) || selectedDept.name.toLowerCase().includes(e.department.toLowerCase()))
    : [];

  const deptIncidents = selectedDept
    ? incidents.filter(i => i.department.toLowerCase().includes(selectedDept.name.toLowerCase()) || selectedDept.name.toLowerCase().includes(i.department.toLowerCase()))
    : [];

  const deptPolicies = selectedDept
    ? policies.filter(p => p.department.toLowerCase().includes(selectedDept.name.toLowerCase()) || p.appliesTo.some(a => a.toLowerCase().includes(selectedDept.name.toLowerCase())))
    : [];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Role Banner */}
      <RoleBanner />

      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-cyan-400" /> Hospital Risk Radar & Department Drill-Down
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time compliance risk scores continuously compiled across clinical wards, operating theaters, and diagnostic units.
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono font-bold">
          {departments.length} Hospital Units Monitored
        </span>
      </div>

      {/* Department Heatmap Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {departments.map(dept => {
          let scoreColor = 'text-emerald-400 border-emerald-800/80 bg-emerald-950/40';
          if (dept.riskScore > 70) scoreColor = 'text-rose-400 border-rose-800/80 bg-rose-950/40';
          else if (dept.riskScore > 45) scoreColor = 'text-amber-400 border-amber-800/80 bg-amber-950/40';

          return (
            <div
              key={dept.id}
              onClick={() => setSelectedDept(dept)}
              className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 hover:border-cyan-400/50 transition-all cursor-pointer group flex flex-col justify-between space-y-4 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {dept.id}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400">
                    {dept.trend === 'UP' && <TrendingUp className="w-3.5 h-3.5 text-rose-400" />}
                    {dept.trend === 'DOWN' && <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />}
                    {dept.trend === 'STABLE' && <Minus className="w-3.5 h-3.5 text-slate-500" />}
                    <span className="font-bold">{dept.trend}</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors flex items-center justify-between">
                  <span>{dept.name}</span>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" /> {dept.location} • Head: {dept.headOfDept}
                </p>
              </div>

              {/* Score Gauge */}
              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Compliance Risk</span>
                  <div className={`text-2xl font-extrabold font-mono ${scoreColor.split(' ')[0]}`}>
                    {dept.riskScore} <span className="text-xs text-slate-500 font-normal">/100</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase">Active Risks</span>
                  <span className="text-xs font-bold text-white font-mono">{dept.activeRisksCount} Active</span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 line-clamp-1">
                Top Vulnerability: <span className="text-amber-300 font-medium">{dept.topRiskCategory}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Risk Radar Drill-Down Modal */}
      {selectedDept && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-3xl max-h-[90vh] bg-[#151B2B] border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    {selectedDept.id}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{selectedDept.location}</span>
                </div>
                <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
                  <Building2 className="w-6 h-6 text-cyan-400" /> {selectedDept.name} Risk & Compliance Drill-Down
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Department Head: <span className="text-slate-200 font-semibold">{selectedDept.headOfDept}</span>
                </p>
              </div>

              <button 
                onClick={() => setSelectedDept(null)} 
                className="p-1.5 rounded-xl bg-[#070A14] text-slate-400 hover:text-white border border-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">COMPLIANCE RISK SCORE</span>
                <div className={`text-3xl font-extrabold font-mono mt-1 ${
                  selectedDept.riskScore > 70 ? 'text-rose-400' : selectedDept.riskScore > 45 ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {selectedDept.riskScore} <span className="text-xs text-slate-500 font-normal">/ 100</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">ACTIVE RISKS & VULNERABILITIES</span>
                <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">
                  {selectedDept.activeRisksCount}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">CRITICAL OPEN INCIDENTS</span>
                <div className="text-3xl font-extrabold font-mono text-rose-400 mt-1">
                  {selectedDept.criticalIncidentsCount}
                </div>
              </div>
            </div>

            {/* Active Mitigation Protocol */}
            <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/80 space-y-1 text-xs">
              <span className="font-bold text-cyan-400 font-mono uppercase tracking-wider text-[11px] block">
                Active Department Mitigation Plan:
              </span>
              <p className="text-slate-300 leading-relaxed">
                Primary focus on <span className="text-white font-bold">{selectedDept.topRiskCategory}</span>. Enforcing mandatory 2-nurse MAR barcode double verification on Pyxis dispensers and daily isolation chamber pressure audit logs.
              </p>
            </div>

            {/* Active Incidents linked to this unit */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 text-rose-400">
                  <ShieldAlert className="w-4 h-4" /> Active Department Incidents ({deptIncidents.length})
                </span>
                <button
                  onClick={() => {
                    setActiveTab('incident-workspace');
                    setSelectedDept(null);
                  }}
                  className="text-cyan-400 hover:underline flex items-center gap-1 font-sans text-[11px]"
                >
                  View All in Workspace <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              {deptIncidents.length === 0 ? (
                <div className="p-4 rounded-xl bg-[#070A14] text-center text-slate-500 text-xs">
                  No active incidents recorded for {selectedDept.name}.
                </div>
              ) : (
                <div className="space-y-2">
                  {deptIncidents.map(inc => (
                    <div
                      key={inc.id}
                      onClick={() => {
                        setSelectedIncidentForWorkspace(inc);
                        setActiveTab('incident-workspace');
                        setSelectedDept(null);
                      }}
                      className="p-3.5 rounded-xl bg-[#070A14] border border-slate-800 hover:border-cyan-400/50 transition-all cursor-pointer flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-mono text-[10px] font-bold text-cyan-400">{inc.id}</span>
                          <RiskBadge level={inc.riskLevel} size="sm" />
                          <span className="text-[10px] text-slate-500 font-mono">{inc.timestamp}</span>
                        </div>
                        <p className="font-medium text-white">{inc.title}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950 text-amber-300 border border-amber-800 block mb-1">
                          {inc.status}
                        </span>
                        <span className="text-[10px] text-cyan-400 hover:underline">Investigate →</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Applicable Policies & Acknowledgements */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 text-cyan-400">
                  <FileText className="w-4 h-4" /> Applicable Policies & Ack Rates ({deptPolicies.length})
                </span>
                <button
                  onClick={() => {
                    setActiveTab('policy-intel');
                    setSelectedDept(null);
                  }}
                  className="text-cyan-400 hover:underline flex items-center gap-1 font-sans text-[11px]"
                >
                  View Directory <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                {deptPolicies.map(pol => (
                  <div
                    key={pol.id}
                    onClick={() => {
                      setSelectedPolicyForExplorer(pol);
                      setActiveTab('policy-explorer');
                      setSelectedDept(null);
                    }}
                    className="p-3 rounded-xl bg-[#070A14] border border-slate-800 hover:border-cyan-400/50 transition-all cursor-pointer flex flex-col justify-between space-y-2"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono font-bold text-cyan-400 text-[10px]">{pol.id}</span>
                        <RiskBadge level={pol.riskLevel} size="sm" />
                      </div>
                      <p className="font-medium text-white text-[11px] line-clamp-1">{pol.name}</p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
                      <span>Ack Rate:</span>
                      <span className={`font-bold ${pol.acknowledgementRate < 85 ? 'text-amber-400' : 'text-emerald-400'}`}>
                        {pol.acknowledgementRate}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Telemetry Events for this department */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <Activity className="w-4 h-4 text-cyan-400" /> Recent Telemetry Exceptions ({deptEvents.length})
                </span>
              </div>

              {deptEvents.length === 0 ? (
                <div className="p-3 rounded-xl bg-[#070A14] text-center text-slate-500 text-xs">
                  No recent telemetry exceptions logged for this unit.
                </div>
              ) : (
                <div className="space-y-2 text-xs">
                  {deptEvents.slice(0, 3).map(evt => (
                    <div key={evt.id} className="p-3 rounded-xl bg-[#070A14] border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                        <span className="text-cyan-400 font-bold">{evt.id} • {evt.source}</span>
                        <span>{evt.timestamp}</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">{evt.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setSelectedDept(null)}
                className="px-4 py-2 rounded-xl bg-[#070A14] text-slate-300 hover:bg-slate-800 text-xs font-semibold"
              >
                Close Drill-Down
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

