import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserCheck, Shield, Stethoscope, FileCheck2, Activity } from 'lucide-react';

export const RoleBanner: React.FC = () => {
  const { currentRole } = useApp();

  const roleInfo = {
    'Hospital Administrator': {
      icon: Shield,
      color: 'text-indigo-400 border-indigo-800/60 bg-indigo-950/40',
      label: 'Administrator Lens',
      desc: 'Focusing on hospital-wide compliance metrics, legal liability reduction, department risk heatmaps, and executive governance.'
    },
    'Nurse Manager': {
      icon: Stethoscope,
      color: 'text-emerald-400 border-emerald-800/60 bg-emerald-950/40',
      label: 'Nurse Manager Lens',
      desc: 'Focusing on Ward 4B & 3A shift events, bedside medication 5-Right double checks, fall assessments, and nurse policy handovers.'
    },
    'Compliance Officer': {
      icon: FileCheck2,
      color: 'text-cyan-400 border-cyan-800/60 bg-cyan-950/40',
      label: 'Compliance Officer Lens',
      desc: 'Focusing on policy version histories, staff acknowledgement gap rates, tamper-evident audit ledgers, and JCI accreditation readiness.'
    },
    'Infection Control Officer': {
      icon: Activity,
      color: 'text-rose-400 border-rose-800/60 bg-rose-950/40',
      label: 'Infection Control Lens',
      desc: 'Focusing on airborne isolation e-Tagging, negative pressure room status, contact tracing, and pathogen exposure containment.'
    },
    'Quality Manager': {
      icon: UserCheck,
      color: 'text-amber-400 border-amber-800/60 bg-amber-950/40',
      label: 'Quality Manager Lens',
      desc: 'Focusing on Root Cause Analysis (RCA) cycle times, sentinel event prevention, and incident corrective action workflows.'
    }
  }[currentRole];

  if (!roleInfo) return null;

  const Icon = roleInfo.icon;

  return (
    <div className={`p-3 rounded-xl border ${roleInfo.color} mb-4 transition-all flex items-center justify-between text-xs`}>
      <div className="flex items-center gap-2.5">
        <Icon className="w-4 h-4 shrink-0" />
        <div>
          <span className="font-bold uppercase tracking-wider text-[11px] font-mono mr-2">{roleInfo.label}:</span>
          <span className="text-slate-300">{roleInfo.desc}</span>
        </div>
      </div>
      <span className="hidden md:inline-block text-[10px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
        Demo Persona
      </span>
    </div>
  );
};
