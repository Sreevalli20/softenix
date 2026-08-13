/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { JudgeDemoBanner } from './components/common/JudgeDemoBanner';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';

import { LandingView } from './components/views/LandingView';
import { CommandCenterView } from './components/views/CommandCenterView';
import { PolicyIntelView } from './components/views/PolicyIntelView';
import { PolicyExplorerView } from './components/views/PolicyExplorerView';
import { LiveEventStreamView } from './components/views/LiveEventStreamView';
import { RiskComplianceView } from './components/views/RiskComplianceView';
import { IncidentWorkspaceView } from './components/views/IncidentWorkspaceView';
import { AuditTimelineView } from './components/views/AuditTimelineView';
import { PolicySimulatorView } from './components/views/PolicySimulatorView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { SettingsView } from './components/views/SettingsView';

function AppContent() {
  const { activeTab } = useApp();

  const renderActiveView = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingView />;
      case 'command-center':
        return <CommandCenterView />;
      case 'policy-intel':
        return <PolicyIntelView />;
      case 'policy-explorer':
        return <PolicyExplorerView />;
      case 'event-stream':
        return <LiveEventStreamView />;
      case 'risk-compliance':
        return <RiskComplianceView />;
      case 'incident-workspace':
        return <IncidentWorkspaceView />;
      case 'audit-timeline':
        return <AuditTimelineView />;
      case 'policy-simulator':
        return <PolicySimulatorView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <CommandCenterView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-300 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950 antialiased">
      {/* Top Guided Demo Banner */}
      <JudgeDemoBanner />

      {/* Main Top Navigation Navbar */}
      <Navbar />

      {/* Main Container Layout */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        {/* Left Navigation Sidebar */}
        <Sidebar />

        {/* Main Workspace Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 min-w-0 overflow-x-hidden">
          {renderActiveView()}
        </main>
      </div>

      {/* Global Command K Search Palette Modal */}
      <GlobalSearchModal />

      {/* Footer Disclaimer */}
      <footer className="h-9 bg-[#070A14] border-t border-slate-800 flex items-center justify-between px-6 text-[10px] text-slate-500">
        <div className="flex items-center gap-4">
          <span className="font-bold uppercase tracking-widest text-slate-500">CarePolicy AI • Synthetic Demo Environment</span>
          <span className="text-slate-600 hidden sm:inline italic">No real patient data — All identifiers generated</span>
        </div>
        <div className="flex items-center gap-6">
          <span>Uptime: <span className="text-emerald-400 font-mono">14d 02h 11m</span></span>
          <span>Rules Engine: <span className="text-cyan-400 font-mono">v4.8.2 PROD</span></span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
