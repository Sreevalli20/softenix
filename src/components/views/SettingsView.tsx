import React from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, RefreshCw, User, Building, Radio, ShieldCheck, Sparkles } from 'lucide-react';
import { UserRole } from '../../types';

export const SettingsView: React.FC = () => {
  const { 
    currentRole, 
    setCurrentRole, 
    selectedHospital, 
    setSelectedHospital, 
    isLiveStreaming, 
    toggleLiveStreaming, 
    resetDemoData,
    startJudgeDemo
  } = useApp();

  const roles: UserRole[] = [
    'Hospital Administrator',
    'Nurse Manager',
    'Compliance Officer',
    'Infection Control Officer',
    'Quality Manager'
  ];

  const hospitals = [
    'Asterion General Hospital (Main Campus) - Hyderabad',
    'Asterion Healthcare City - Gachibowli',
    'Asterion Emergency Care - Jubilee Hills'
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12 max-w-4xl mx-auto">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-cyan-400" /> Command Settings & Demo Configuration
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Configure application demo personas, event generator controls, and data state.
          </p>
        </div>

        <button
          onClick={startJudgeDemo}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold text-xs shadow-lg transition-all"
        >
          <Sparkles className="w-4 h-4 text-slate-950 fill-slate-950" />
          <span>Launch Judge Demo</span>
        </button>
      </div>

      {/* DEMO MODE EXPLANATION PANEL */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-cyan-500/30 space-y-3 shadow-xl">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
          <ShieldCheck className="w-5 h-5" /> DEMO MODE ACTIVE
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          This environment uses synthetic hospital operational data and a local deterministic policy simulation engine. It is designed for demonstration purposes and does not require external backend keys or real hospital API connections.
        </p>
      </div>

      {/* Persona Role Switcher */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-lg">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold flex items-center gap-2">
          <User className="w-4 h-4 text-cyan-400" /> Demo Role Perspective Switcher
        </h3>
        <p className="text-xs text-slate-400">
          Changing roles modifies the emphasis and operational lens across the application.
        </p>

        <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
          {roles.map(r => (
            <button
              key={r}
              onClick={() => setCurrentRole(r)}
              className={`p-3.5 rounded-xl border text-left text-xs transition-all ${
                currentRole === r
                  ? 'bg-cyan-950 text-cyan-300 border-cyan-700 font-bold shadow-md'
                  : 'bg-[#070A14] text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{r}</span>
                {currentRole === r && <span className="h-2 w-2 rounded-full bg-cyan-400"></span>}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Hospital Selection */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-3 shadow-lg">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold flex items-center gap-2">
          <Building className="w-4 h-4 text-cyan-400" /> Facility Network Target
        </h3>

        <div className="space-y-2 pt-1">
          {hospitals.map(h => (
            <button
              key={h}
              onClick={() => setSelectedHospital(h)}
              className={`w-full p-3.5 rounded-xl border text-left text-xs transition-all flex items-center justify-between ${
                selectedHospital === h
                  ? 'bg-cyan-950 text-cyan-300 border-cyan-700 font-bold'
                  : 'bg-[#070A14] text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <span>{h}</span>
              {selectedHospital === h && <span className="h-2 w-2 rounded-full bg-cyan-400"></span>}
            </button>
          ))}
        </div>
      </div>

      {/* Real-time Generator & Reset State */}
      <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-lg">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-400 font-bold flex items-center gap-2">
          <Radio className="w-4 h-4 text-cyan-400" /> Data Management & Controls
        </h3>

        <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#070A14] border border-slate-800 text-xs">
          <div>
            <span className="font-semibold text-white block">Automatic Hospital Event Stream</span>
            <span className="text-slate-400 text-[11px]">Generates synthetic hospital events every 7 seconds</span>
          </div>
          <button
            onClick={toggleLiveStreaming}
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold transition-all ${
              isLiveStreaming
                ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {isLiveStreaming ? 'Streaming ON' : 'Streaming OFF'}
          </button>
        </div>

        <div className="flex items-center justify-between p-3.5 rounded-xl bg-rose-950/20 border border-rose-900/40 text-xs">
          <div>
            <span className="font-semibold text-rose-300 block">Reset Application Demo Data</span>
            <span className="text-slate-400 text-[11px]">Restores default policies, incidents, and audit timeline</span>
          </div>
          <button
            onClick={resetDemoData}
            className="px-3 py-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 font-bold transition-colors flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Demo
          </button>
        </div>
      </div>

      {/* Privacy Notice Footer */}
      <div className="p-4 rounded-xl bg-[#070A14] border border-slate-800 text-center text-[11px] text-slate-500">
        Synthetic demonstration environment — no real patient data. Designed for Asterion General Hospital hackathon showcase.
      </div>
    </div>
  );
};
