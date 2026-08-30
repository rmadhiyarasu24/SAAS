import React, { useRef, useEffect } from 'react';
import { initialNotifications } from '../../data/mockData';
import { PageId } from './Sidebar';
import { Clock, Users, AlertTriangle, ChevronRight, Check } from 'lucide-react';

interface NotificationsPopoverProps {
  onClose: () => void;
  onNavigate: (page: PageId, extraId?: string) => void;
}

export const NotificationsPopover: React.FC<NotificationsPopoverProps> = ({
  onClose,
  onNavigate,
}) => {
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'followup_overdue':
        return <Clock className="w-4 h-4 text-rose-600" />;
      case 'high_priority_lead':
        return <Users className="w-4 h-4 text-emerald-600" />;
      case 'human_handoff':
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      default:
        return <Clock className="w-4 h-4 text-neutral-600" />;
    }
  };

  return (
    <div
      ref={popoverRef}
      className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-neutral-200/80 p-4 z-50 animate-in fade-in zoom-in-95 duration-150"
    >
      <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-[#1D1D1F]">Notifications</h4>
          <p className="text-xs text-neutral-500">3 items requiring sales attention</p>
        </div>
        <span className="text-[10px] font-medium bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full">
          3 Unread
        </span>
      </div>

      <div className="space-y-2 max-h-80 overflow-y-auto">
        {initialNotifications.map((n) => (
          <div
            key={n.id}
            onClick={() => onNavigate(n.targetPage as PageId, n.targetId)}
            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-neutral-50 cursor-pointer border border-transparent hover:border-neutral-200/60 transition-all group"
          >
            <div className="mt-0.5 p-1.5 rounded-lg bg-neutral-100 shrink-0 group-hover:bg-white group-hover:shadow-2xs transition-all">
              {getIcon(n.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#1D1D1F] truncate group-hover:text-black">
                  {n.title}
                </p>
                <span className="text-[10px] text-neutral-400 shrink-0">{n.time}</span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5 line-clamp-2 leading-relaxed">
                {n.description}
              </p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700 shrink-0 self-center opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>

      <div className="pt-3 mt-2 border-t border-neutral-100 flex items-center justify-between">
        <button
          onClick={onClose}
          className="text-xs text-neutral-500 hover:text-neutral-800 transition-colors"
        >
          Dismiss all
        </button>
        <button
          onClick={() => onNavigate('followups')}
          className="text-xs font-medium text-[#1D1D1F] hover:underline"
        >
          View all follow-ups →
        </button>
      </div>
    </div>
  );
};
