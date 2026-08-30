import React from 'react';
import { CustomerTimelineEvent } from '../../types';
import { Mic, Mail, MessageSquare, Sparkles, Calendar, ArrowDown } from 'lucide-react';

interface CustomerTimelineProps {
  events: CustomerTimelineEvent[];
  className?: string;
}

export const CustomerTimeline: React.FC<CustomerTimelineProps> = ({
  events,
  className = '',
}) => {
  const getIcon = (channel: string) => {
    switch (channel) {
      case 'voice':
        return <Mic className="w-3.5 h-3.5 text-neutral-700" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5 text-neutral-700" />;
      case 'text':
        return <MessageSquare className="w-3.5 h-3.5 text-neutral-700" />;
      case 'ai_analysis':
        return <Sparkles className="w-3.5 h-3.5 text-amber-600" />;
      case 'follow_up':
        return <Calendar className="w-3.5 h-3.5 text-emerald-600" />;
      default:
        return <Calendar className="w-3.5 h-3.5 text-neutral-700" />;
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
        Customer Timeline
      </h4>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-200">
        {events.map((ev, index) => (
          <div key={ev.id || index} className="relative group">
            {/* Timeline Dot Icon */}
            <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-white border border-neutral-300 shadow-2xs flex items-center justify-center text-xs">
              {getIcon(ev.channel)}
            </div>

            <div className="bg-neutral-50 p-3.5 rounded-xl border border-neutral-200/60 hover:bg-white hover:border-neutral-300 hover:shadow-2xs transition-all">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-[#1D1D1F]">{ev.title}</span>
                <span className="text-[11px] text-neutral-400">{ev.date}</span>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                {ev.description}
              </p>
              {ev.meta && (
                <span className="inline-block text-[10px] text-neutral-500 font-medium mt-1 bg-white px-2 py-0.5 rounded border border-neutral-200">
                  {ev.meta}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
