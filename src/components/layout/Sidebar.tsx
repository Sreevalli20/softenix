import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Activity, 
  FileText, 
  Search, 
  Radio, 
  ShieldAlert, 
  AlertCircle, 
  History, 
  Cpu, 
  BarChart3, 
  Settings, 
  Home,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, incidents, events } = useApp();

  const openIncidentsCount = incidents.filter(i => i.status !== 'Closed' && i.status !== 'Resolved').length;
  const activeEventsCount = events.filter(e => e.status === 'ACTIVE').length;

  const navItems = [
    { id: 'landing', label: 'Intro Overview', icon: Home, badge: null, group: 'CORE' },
    { id: 'command-center', label: 'Command Center', icon: Activity, badge: activeEventsCount > 0 ? `${activeEventsCount} Active` : null, badgeColor: 'bg-rose-950/80 text-rose-300 border-rose-800', group: 'MONITORING' },
    { id: 'event-stream', label: 'Live Event Stream', icon: Radio, badge: 'Live', badgeColor: 'bg-emerald-950/80 text-emerald-300 border-emerald-800', group: 'MONITORING' },
    { id: 'policy-intel', label: 'Policy Intelligence', icon: FileText, badge: '142', badgeColor: 'bg-slate-800 text-slate-300 border-slate-700', group: 'POLICIES' },
    { id: 'policy-explorer', label: 'Policy Explorer', icon: Search, badge: null, group: 'POLICIES' },
    { id: 'policy-simulator', label: 'Policy Simulator', icon: Cpu, badge: 'Pulse™', badgeColor: 'bg-cyan-950/80 text-cyan-300 border-cyan-800', group: 'SIMULATION' },
    { id: 'risk-compliance', label: 'Risk & Compliance', icon: ShieldAlert, badge: null, group: 'RISK' },
    { id: 'incident-workspace', label: 'Incident Workspace', icon: AlertCircle, badge: openIncidentsCount > 0 ? `${openIncidentsCount}` : null, badgeColor: 'bg-amber-950/80 text-amber-300 border-amber-800', group: 'RISK' },
    { id: 'audit-timeline', label: 'Audit Timeline', icon: History, badge: 'Tamper-Proof', badgeColor: 'bg-slate-800 text-slate-400 border-slate-700', group: 'GOVERNANCE' },
    { id: 'analytics', label: 'Compliance Analytics', icon: BarChart3, badge: null, group: 'GOVERNANCE' },
    { id: 'settings', label: 'Settings & Demo', icon: Settings, badge: null, group: 'SYSTEM' },
  ];

  const groups = Array.from(new Set(navItems.map(item => item.group)));

  return (
    <aside className="w-64 bg-[#070A14] border-r border-slate-800 flex flex-col h-[calc(100vh-4rem)] sticky top-16 shrink-0 overflow-y-auto">
      <div className="p-3 space-y-6">
        {groups.map(group => (
          <div key={group}>
            <div className="px-3 text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-1 font-bold">
              {group}
            </div>
            <div className="space-y-0.5">
              {navItems.filter(i => i.group === group).map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                      isActive 
                        ? 'bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-400 font-semibold shadow-sm' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className={`w-4 h-4 shrink-0 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                      <span className="truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border ${item.badgeColor || 'bg-slate-800 text-slate-400 border-slate-700'} shrink-0`}>
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Info */}
      <div className="mt-auto p-3 border-t border-slate-800 bg-[#0A0E1A] text-slate-500 text-[11px]">
        <div className="flex items-center justify-between text-slate-400 font-mono text-[10px]">
          <span>Asterion General</span>
          <span className="text-emerald-400">Policy Pulse™</span>
        </div>
        <p className="mt-1 text-[10px] text-slate-600 line-clamp-1">
          Hyderabad Operations Command Center
        </p>
      </div>
    </aside>
  );
};
