import React from 'react';
import { RiskLevel } from '../../types';

interface RiskBadgeProps {
  level: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
  showPulse?: boolean;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ level, size = 'md', showPulse = false }) => {
  let bg = 'bg-slate-800 text-slate-300 border-slate-700';
  let pulseColor = '';

  switch (level) {
    case 'SAFE':
      bg = 'bg-emerald-950/80 text-emerald-400 border-emerald-800/60';
      pulseColor = 'bg-emerald-500';
      break;
    case 'LOW':
      bg = 'bg-cyan-950/80 text-cyan-400 border-cyan-800/60';
      pulseColor = 'bg-cyan-500';
      break;
    case 'MEDIUM':
      bg = 'bg-amber-950/80 text-amber-400 border-amber-800/60';
      pulseColor = 'bg-amber-500';
      break;
    case 'HIGH':
      bg = 'bg-orange-950/80 text-orange-400 border-orange-800/60';
      pulseColor = 'bg-orange-500';
      break;
    case 'CRITICAL':
      bg = 'bg-rose-950/90 text-rose-300 border-rose-700/80 font-bold';
      pulseColor = 'bg-rose-500';
      break;
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3.5 py-1.5 text-sm font-semibold'
  }[size];

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${bg} ${sizeClasses} transition-all`}>
      {showPulse && (
        <span className="relative flex h-2 w-2">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${pulseColor} opacity-75`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${pulseColor}`}></span>
        </span>
      )}
      {level}
    </span>
  );
};
