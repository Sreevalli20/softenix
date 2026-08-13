import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  Building2 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const AnalyticsView: React.FC = () => {
  const { departments, policies, incidents, events } = useApp();

  // Mock 30 day compliance trend data
  const trendData = [
    { day: 'Day 1', compliance: 94.2, risks: 12 },
    { day: 'Day 5', compliance: 95.1, risks: 10 },
    { day: 'Day 10', compliance: 96.0, risks: 8 },
    { day: 'Day 15', compliance: 95.8, risks: 9 },
    { day: 'Day 20', compliance: 96.9, risks: 6 },
    { day: 'Day 25', compliance: 97.4, risks: 5 },
    { day: 'Day 30', compliance: 97.8, risks: events.filter(e => e.status === 'ACTIVE').length }
  ];

  const deptChartData = departments.map(d => ({
    name: d.name.split(' ')[0],
    riskScore: d.riskScore,
    activeRisks: d.activeRisksCount
  }));

  const severityCounts = {
    CRITICAL: incidents.filter(i => i.severity === 'CRITICAL').length || 2,
    HIGH: incidents.filter(i => i.severity === 'HIGH').length || 4,
    MEDIUM: incidents.filter(i => i.severity === 'MEDIUM').length || 3,
    SAFE: 8
  };

  const pieData = [
    { name: 'Critical', value: severityCounts.CRITICAL, color: '#f43f5e' },
    { name: 'High', value: severityCounts.HIGH, color: '#f97316' },
    { name: 'Medium', value: severityCounts.MEDIUM, color: '#f59e0b' },
    { name: 'Safe / Resolved', value: severityCounts.SAFE, color: '#10b981' }
  ];

  const ackData = policies.slice(0, 6).map(p => ({
    id: p.id,
    rate: p.acknowledgementRate
  }));

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-lg">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-400" /> Compliance Analytics & Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time telemetry and compliance trend metrics compiled across all hospital departments.
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono">
          Asterion General Metrics Engine
        </span>
      </div>

      {/* Top 4 Metric KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-1 shadow-lg">
          <span className="text-xs font-medium text-slate-400">Hospital Compliance Index</span>
          <div className="text-3xl font-extrabold text-white font-mono">97.8%</div>
          <span className="text-[10px] text-emerald-400 font-mono">+1.2% over 30 days</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-1 shadow-lg">
          <span className="text-xs font-medium text-slate-400">Avg Incident Resolution</span>
          <div className="text-3xl font-extrabold text-cyan-400 font-mono">24.5 min</div>
          <span className="text-[10px] text-cyan-300 font-mono">Target: &lt; 30 min</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-1 shadow-lg">
          <span className="text-xs font-medium text-slate-400">Avg Policy Ack Rate</span>
          <div className="text-3xl font-extrabold text-teal-400 font-mono">95.6%</div>
          <span className="text-[10px] text-slate-400 font-mono">142 Policies Monitored</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-1 shadow-lg">
          <span className="text-xs font-medium text-slate-400">Avoided Exposure Events</span>
          <div className="text-3xl font-extrabold text-emerald-400 font-mono">100%</div>
          <span className="text-[10px] text-emerald-400 font-mono">Zero harm benchmark</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Compliance Trend Chart */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" /> 30-Day Hospital Compliance Trend
            </h3>
            <span className="text-[10px] font-mono text-cyan-400">Goal: 98%</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis domain={[90, 100]} stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#070A14', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} 
                />
                <Area type="monotone" dataKey="compliance" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorComp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Risk Scores Bar Chart */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400" /> Risk Score by Department
            </h3>
            <span className="text-[10px] font-mono text-slate-400">0 - 100 Risk Scale</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptChartData}>
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#070A14', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} 
                />
                <Bar dataKey="riskScore" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Incident Severity Pie Chart */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-rose-400" /> Incident Severity Breakdown
          </h3>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#070A14', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Policy Ack Rate Bar Chart */}
        <div className="p-6 rounded-2xl bg-[#151B2B] border border-slate-800 space-y-4 shadow-xl">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Policy Acknowledgement Rate (%)
          </h3>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ackData}>
                <XAxis dataKey="id" stroke="#64748b" fontSize={10} tickLine={false} />
                <YAxis domain={[80, 100]} stroke="#64748b" fontSize={10} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#070A14', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="rate" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
