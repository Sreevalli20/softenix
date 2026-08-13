import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, FileText, AlertTriangle, Building2, Clock, X, ChevronRight } from 'lucide-react';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchOpen, 
    setIsSearchOpen, 
    searchQuery, 
    setSearchQuery, 
    policies, 
    incidents, 
    departments, 
    events,
    setActiveTab,
    setSelectedPolicyForExplorer,
    setSelectedIncidentForWorkspace
  } = useApp();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (isSearchOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const query = searchQuery.toLowerCase().trim();

  const filteredPolicies = query ? policies.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.id.toLowerCase().includes(query) || 
    p.department.toLowerCase().includes(query) ||
    p.keywords.some(k => k.toLowerCase().includes(query))
  ) : policies.slice(0, 3);

  const filteredIncidents = query ? incidents.filter(i => 
    i.id.toLowerCase().includes(query) || 
    i.eventType.toLowerCase().includes(query) ||
    i.department.toLowerCase().includes(query) ||
    (i.patientId && i.patientId.toLowerCase().includes(query))
  ) : incidents.slice(0, 3);

  const filteredDepts = query ? departments.filter(d => 
    d.name.toLowerCase().includes(query) || 
    d.headOfDept.toLowerCase().includes(query)
  ) : departments.slice(0, 2);

  const filteredEvents = query ? events.filter(e => 
    e.eventType.toLowerCase().includes(query) || 
    e.description.toLowerCase().includes(query) ||
    (e.patientId && e.patientId.toLowerCase().includes(query))
  ) : events.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 bg-slate-950/80 backdrop-blur-md animate-fade-in p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-900/90">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search policies, incidents, patient IDs (e.g. PT-1042), departments..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-slate-500 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] font-mono text-slate-500 px-1.5 py-0.5 rounded border border-slate-800 bg-slate-950">
            ESC
          </span>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Policies */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              Hospital Policies ({filteredPolicies.length})
            </div>
            <div className="space-y-1.5">
              {filteredPolicies.map(pol => (
                <div
                  key={pol.id}
                  onClick={() => {
                    setSelectedPolicyForExplorer(pol);
                    setActiveTab('policy-explorer');
                    setIsSearchOpen(false);
                  }}
                  className="p-2.5 rounded-lg border border-slate-800/80 bg-slate-900/50 hover:bg-slate-800/80 hover:border-cyan-500/40 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-cyan-400">{pol.id}</span>
                    <span className="text-xs text-slate-200 group-hover:text-cyan-300 font-medium">{pol.name}</span>
                    <span className="text-[10px] text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">{pol.department}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Incidents */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
              Incidents & Escalations ({filteredIncidents.length})
            </div>
            <div className="space-y-1.5">
              {filteredIncidents.map(inc => (
                <div
                  key={inc.id}
                  onClick={() => {
                    setSelectedIncidentForWorkspace(inc);
                    setActiveTab('incident-workspace');
                    setIsSearchOpen(false);
                  }}
                  className="p-2.5 rounded-lg border border-slate-800/80 bg-slate-900/50 hover:bg-slate-800/80 hover:border-amber-500/40 transition-all cursor-pointer flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-amber-400">{inc.id}</span>
                    <span className="text-xs text-slate-200 group-hover:text-amber-300 font-medium">{inc.eventType}</span>
                    {inc.patientId && <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-1.5 py-0.5 rounded">{inc.patientId}</span>}
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded font-medium bg-slate-800 text-slate-300">{inc.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Departments */}
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-400" />
              Hospital Units ({filteredDepts.length})
            </div>
            <div className="grid grid-cols-2 gap-2">
              {filteredDepts.map(dept => (
                <div
                  key={dept.id}
                  onClick={() => {
                    setActiveTab('risk-compliance');
                    setIsSearchOpen(false);
                  }}
                  className="p-2.5 rounded-lg border border-slate-800 bg-slate-900/50 hover:bg-slate-800 hover:border-emerald-500/40 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-200">{dept.name}</span>
                    <span className={`text-xs font-mono font-bold ${dept.riskScore > 70 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      Risk {dept.riskScore}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mt-1">{dept.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-[11px] text-slate-500">
          <span>Tip: Press <kbd className="px-1 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[10px]">Ctrl+K</kbd> anywhere</span>
          <span>CarePolicy Global Command Index</span>
        </div>
      </div>
    </div>
  );
};
