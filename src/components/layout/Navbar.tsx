import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  Search, 
  Bell, 
  Play, 
  Pause, 
  Sparkles, 
  Building, 
  User, 
  ChevronDown, 
  Radio,
  SlidersHorizontal,
  Home
} from 'lucide-react';
import { NotificationDrawer } from '../common/NotificationDrawer';
import { UserRole } from '../../types';

export const Navbar: React.FC = () => {
  const { 
    selectedHospital, 
    setSelectedHospital, 
    currentRole, 
    setCurrentRole, 
    isLiveStreaming, 
    toggleLiveStreaming,
    setIsSearchOpen,
    unreadNotifCount,
    startJudgeDemo,
    activeTab,
    setActiveTab
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [isHospDropdownOpen, setIsHospDropdownOpen] = useState(false);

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
    <>
      <header className="h-16 bg-[#0A0E1A] border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md px-6 flex items-center justify-between gap-4">
        {/* Left Brand */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setActiveTab('landing')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(34,211,238,0.4)] group-hover:scale-105 transition-transform">
              <ShieldAlert className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white font-mono">
                  CarePolicy <span className="text-cyan-400">AI</span>
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
                  v2.4 PROD
                </span>
              </div>
              <span className="text-[10px] text-slate-400 hidden sm:inline-block">
                Hospital Policy & Safety Command Center
              </span>
            </div>
          </div>

          <div className="h-4 w-px bg-slate-800 mx-2 hidden md:block"></div>

          {/* Hospital Selector Dropdown */}
          <div className="relative hidden md:block">
            <button 
              onClick={() => setIsHospDropdownOpen(!isHospDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#151B2B] border border-slate-800 text-xs text-slate-300 hover:border-slate-700 transition-colors"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <Building className="w-3.5 h-3.5 text-cyan-400" />
              <span className="max-w-[200px] truncate font-medium text-white">{selectedHospital.split(' - ')[0]}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {isHospDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-[#151B2B] border border-slate-800 rounded-xl shadow-2xl z-50 p-1.5 animate-fade-in">
                <div className="px-2 py-1 text-[10px] font-mono text-slate-500 uppercase">Select Facility</div>
                {hospitals.map(h => (
                  <button
                    key={h}
                    onClick={() => {
                      setSelectedHospital(h);
                      setIsHospDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      selectedHospital === h ? 'bg-cyan-950/80 text-cyan-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">{h}</span>
                    {selectedHospital === h && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Environment Status Badge */}
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#151B2B] border border-slate-800 text-xs">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="font-mono text-[11px] text-emerald-400 font-semibold uppercase tracking-tighter">
              ● System Operational
            </span>
          </div>

          {/* Live Stream Event Toggle */}
          <button
            onClick={toggleLiveStreaming}
            title={isLiveStreaming ? "Pause real-time event generator" : "Start real-time hospital event stream"}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-all ${
              isLiveStreaming
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/80 animate-pulse'
                : 'bg-[#151B2B] text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            <Radio className={`w-3.5 h-3.5 ${isLiveStreaming ? 'text-emerald-400 animate-spin' : 'text-slate-500'}`} />
            <span className="hidden sm:inline">{isLiveStreaming ? 'LIVE STREAMING' : 'STREAM PAUSED'}</span>
          </button>

          {/* Quick Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#151B2B] border border-slate-800 text-slate-400 hover:text-white text-xs hover:border-cyan-400 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline text-slate-400">Search policies...</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-[#0A0E1A] border border-slate-800 text-slate-500 rounded">
              Ctrl+K
            </kbd>
          </button>

          {/* Judge Demo Button */}
          <button
            onClick={startJudgeDemo}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
            <span className="whitespace-nowrap">Run 90-sec Demo</span>
          </button>

          {/* Notification Bell */}
          <button
            onClick={() => setIsNotifOpen(true)}
            className="relative p-2 rounded-lg bg-[#151B2B] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
          >
            <Bell className="w-4 h-4 text-slate-300" />
            {unreadNotifCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-rose-500 text-[10px] font-bold font-mono text-white flex items-center justify-center">
                {unreadNotifCount}
              </span>
            )}
          </button>

          {/* Role Switcher & SC Avatar */}
          <div className="relative flex items-center gap-2">
            <button
              onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#151B2B] border border-slate-800 text-xs text-slate-200 hover:border-slate-700 transition-colors"
            >
              <div className="text-right hidden xl:block">
                <p className="text-xs text-white font-bold leading-tight">Dr. Sarah Chen</p>
                <p className="text-[10px] text-slate-500 leading-tight">{currentRole}</p>
              </div>
              <div className="w-7 h-7 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-[11px] font-bold text-white shrink-0">SC</div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {isRoleDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-64 bg-[#151B2B] border border-slate-800 rounded-xl shadow-2xl z-50 p-1.5 animate-fade-in">
                <div className="px-2 py-1 text-[10px] font-mono text-slate-500 uppercase">Role Perspective</div>
                {roles.map(r => (
                  <button
                    key={r}
                    onClick={() => {
                      setCurrentRole(r);
                      setIsRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                      currentRole === r ? 'bg-cyan-950/80 text-cyan-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{r}</span>
                    {currentRole === r && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Notification Drawer Modal */}
      <NotificationDrawer isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </>
  );
};
