import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCheck, AlertTriangle, Info, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({ isOpen, onClose }) => {
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, setActiveTab } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-semibold text-white">Hospital Policy Alerts</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-mono">
              {notifications.filter(n => !n.read).length} Unread
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={markAllNotificationsAsRead}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors px-2 py-1 rounded hover:bg-slate-800"
            >
              <CheckCheck className="w-3.5 h-3.5 text-slate-400" /> Mark all read
            </button>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              <CheckCircle2 className="w-10 h-10 mx-auto mb-2 text-emerald-500 opacity-60" />
              <p className="text-sm font-medium">All notifications cleared</p>
              <p className="text-xs text-slate-600 mt-1">Hospital operating within threshold</p>
            </div>
          ) : (
            notifications.map(n => (
              <div 
                key={n.id}
                onClick={() => {
                  markNotificationAsRead(n.id);
                  if (n.relatedType === 'event') setActiveTab('event-stream');
                  if (n.relatedType === 'incident') setActiveTab('incident-workspace');
                  if (n.relatedType === 'policy') setActiveTab('policy-intel');
                  onClose();
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                  n.read 
                    ? 'bg-slate-900/50 border-slate-800/60 opacity-70 hover:opacity-100' 
                    : 'bg-slate-800/80 border-slate-700/80 hover:border-cyan-500/50 shadow-md'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {n.type === 'CRITICAL' && <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />}
                    {n.type === 'WARNING' && <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />}
                    {n.type === 'INFO' && <Info className="w-5 h-5 text-cyan-400 shrink-0" />}
                    {n.type === 'RESOLVED' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-slate-200 truncate">{n.title}</h4>
                      <span className="text-[10px] text-slate-500 font-mono whitespace-nowrap">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">{n.message}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[10px] text-cyan-400 font-medium hover:underline">
                        View Details →
                      </span>
                      {!n.read && (
                        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400"></span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-900/90 text-center">
          <p className="text-[11px] text-slate-500">
            CarePolicy Real-Time Broadcast Engine • Asterion Command Center
          </p>
        </div>
      </div>
    </div>
  );
};
