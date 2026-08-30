import React from 'react';
import { Users, Clock, Flame, AlertTriangle } from 'lucide-react';
import { PageId } from '../layout/Sidebar';

interface StatCardsProps {
  onNavigate: (page: PageId) => void;
  totalLeads?: number;
  followUpsCount?: number;
  highPriorityCount?: number;
  handoffsCount?: number;
}

export const StatCards: React.FC<StatCardsProps> = ({
  onNavigate,
  totalLeads = 42,
  followUpsCount = 8,
  highPriorityCount = 5,
  handoffsCount = 3,
}) => {
  const stats = [
    {
      id: 'leads',
      label: 'Total Leads',
      value: totalLeads,
      icon: <Users className="w-4 h-4 text-neutral-600" />,
      subtext: 'Active pipeline',
      page: 'leads' as PageId,
      badge: '+6 this week',
    },
    {
      id: 'followups',
      label: 'Follow-Ups',
      value: followUpsCount,
      icon: <Clock className="w-4 h-4 text-neutral-600" />,
      subtext: '3 overdue today',
      page: 'followups' as PageId,
      highlight: true,
    },
    {
      id: 'high_priority',
      label: 'High Priority',
      value: highPriorityCount,
      icon: <Flame className="w-4 h-4 text-rose-500" />,
      subtext: 'Requires immediate action',
      page: 'leads' as PageId,
      badgeColor: 'text-rose-600 bg-rose-50',
    },
    {
      id: 'handoffs',
      label: 'Human Handoffs',
      value: handoffsCount,
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />,
      subtext: 'Low confidence review',
      page: 'handoffs' as PageId,
      highlightHandoff: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {stats.map((stat) => (
        <div
          key={stat.id}
          onClick={() => onNavigate(stat.page)}
          className="group relative bg-white p-5 rounded-2xl border border-neutral-200/70 hover:border-neutral-300 hover:shadow-xs transition-all duration-200 cursor-pointer"
        >
          <div className="flex items-center justify-between text-neutral-500 mb-3">
            <span className="text-xs font-medium text-neutral-500">{stat.label}</span>
            <div className="p-1.5 rounded-lg bg-neutral-50 group-hover:bg-neutral-100 transition-colors">
              {stat.icon}
            </div>
          </div>

          <div className="flex items-baseline justify-between">
            <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F]">
              {stat.value}
            </span>
          </div>

          <p className="text-xs text-neutral-400 mt-2 font-normal flex items-center justify-between">
            <span>{stat.subtext}</span>
            <span className="text-[11px] font-medium text-neutral-500 group-hover:text-neutral-900 group-hover:translate-x-0.5 transition-all">
              →
            </span>
          </p>
        </div>
      ))}
    </div>
  );
};
