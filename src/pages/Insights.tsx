import React from 'react';
import { Sparkles, TrendingUp, Users, CheckCircle2, ShieldCheck, PieChart, BarChart2, Radio } from 'lucide-react';

export const Insights: React.FC = () => {
  const channelData = [
    { label: 'Voice Calls', count: 68, percentage: 53, color: 'bg-neutral-900' },
    { label: 'Inbound Emails', count: 41, percentage: 32, color: 'bg-neutral-600' },
    { label: 'SMS & WhatsApp', count: 19, percentage: 15, color: 'bg-neutral-400' },
  ];

  const priorityData = [
    { label: 'High Priority', count: 18, percentage: 43, color: 'bg-rose-500', textColor: 'text-rose-700', bgLight: 'bg-rose-50' },
    { label: 'Medium Priority', count: 16, percentage: 38, color: 'bg-amber-500', textColor: 'text-amber-800', bgLight: 'bg-amber-50' },
    { label: 'Low Priority', count: 8, percentage: 19, color: 'bg-neutral-400', textColor: 'text-neutral-700', bgLight: 'bg-neutral-100' },
  ];

  const languageData = [
    { label: 'Tamil', percentage: 42, calls: 54 },
    { label: 'English', percentage: 28, calls: 36 },
    { label: 'Hindi', percentage: 18, calls: 23 },
    { label: 'Telugu / Malayalam', percentage: 12, calls: 15 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
          Sales Intelligence Insights
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Real-time metrics on customer intent, voice accuracy, and follow-up completion.
        </p>
      </div>

      {/* 4 Core Highlight Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">High Intent Leads</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-[#1D1D1F]">23</div>
          <p className="text-xs text-neutral-500 mt-2">55% of all active leads</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Follow-Up Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-[#1D1D1F]">82%</div>
          <p className="text-xs text-emerald-700 mt-2 font-medium">+14% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">AI Conversations</span>
            <Radio className="w-4 h-4 text-neutral-600" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-[#1D1D1F]">128</div>
          <p className="text-xs text-neutral-500 mt-2">Transcribed & categorized</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-neutral-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Human Handoffs</span>
            <ShieldCheck className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-3xl font-bold tracking-tight text-[#1D1D1F]">12</div>
          <p className="text-xs text-neutral-500 mt-2">9.3% safety escalation rate</p>
        </div>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lead Priority Breakdown */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Lead Priority Distribution
              </h3>
              <p className="text-xs text-neutral-400">Categorized by urgency & buying intent</p>
            </div>
            <BarChart2 className="w-4 h-4 text-neutral-400" />
          </div>

          {/* Bar Visualizer */}
          <div className="h-4 w-full bg-neutral-100 rounded-full flex overflow-hidden">
            {priorityData.map((item, i) => (
              <div
                key={i}
                style={{ width: `${item.percentage}%` }}
                className={`${item.color} transition-all`}
                title={`${item.label}: ${item.percentage}%`}
              />
            ))}
          </div>

          <div className="space-y-2.5 pt-2">
            {priorityData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className="font-semibold text-neutral-800">{item.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-neutral-500 font-mono">{item.count} leads</span>
                  <span className={`font-semibold px-2 py-0.5 rounded-md ${item.bgLight} ${item.textColor}`}>
                    {item.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Conversations by Channel */}
        <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1D1D1F]">
                Conversations by Channel
              </h3>
              <p className="text-xs text-neutral-400">Total volume across communication streams</p>
            </div>
            <PieChart className="w-4 h-4 text-neutral-400" />
          </div>

          {/* Channel Bar */}
          <div className="h-4 w-full bg-neutral-100 rounded-full flex overflow-hidden">
            {channelData.map((item, i) => (
              <div
                key={i}
                style={{ width: `${item.percentage}%` }}
                className={`${item.color} transition-all`}
                title={`${item.label}: ${item.percentage}%`}
              />
            ))}
          </div>

          <div className="space-y-2.5 pt-2">
            {channelData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                  <span className="font-semibold text-neutral-800">{item.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-neutral-500 font-mono">{item.count} convos</span>
                  <span className="font-semibold px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700">
                    {item.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Language Accuracy Card */}
      <div className="bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#1D1D1F]">
              Regional Language Volume & Understanding
            </h3>
            <p className="text-xs text-neutral-400">
              Breakdown of multilingual speech and text ingested by SAAS
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          {languageData.map((lang, i) => (
            <div key={i} className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/60">
              <span className="text-xs font-bold text-[#1D1D1F] block">{lang.label}</span>
              <div className="text-2xl font-bold tracking-tight text-[#1D1D1F] mt-1">
                {lang.percentage}%
              </div>
              <span className="text-[11px] text-neutral-400 mt-1 block">
                {lang.calls} interactions
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
