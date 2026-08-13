import React from 'react';

interface PulseIndicatorProps {
  status?: 'active' | 'warning' | 'error' | 'idle';
  label?: string;
}

export const PulseIndicator: React.FC<PulseIndicatorProps> = ({ status = 'active', label }) => {
  let color = 'bg-emerald-500';
  let glow = 'bg-emerald-400';

  if (status === 'warning') {
    color = 'bg-amber-500';
    glow = 'bg-amber-400';
  } else if (status === 'error') {
    color = 'bg-rose-500';
    glow = 'bg-rose-400';
  } else if (status === 'idle') {
    color = 'bg-slate-500';
    glow = 'bg-slate-400';
  }

  return (
    <div className="inline-flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5">
        {status !== 'idle' && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${glow} opacity-75`}></span>
        )}
        <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${color}`}></span>
      </span>
      {label && <span className="text-xs font-mono tracking-wider text-slate-300 uppercase">{label}</span>}
    </div>
  );
};
