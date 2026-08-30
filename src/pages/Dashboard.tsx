import React, { useState, useEffect } from 'react';
import { PageId } from '../components/layout/Sidebar';
import { StatCards } from '../components/dashboard/StatCards';
import { NeedsAttentionList } from '../components/dashboard/NeedsAttentionList';
import { RecentConversationsList } from '../components/dashboard/RecentConversationsList';
import { getLeads } from '../services/leadService';
import { getConversations } from '../services/conversationService';
import { getFollowUps } from '../services/leadService';
import { getHandoffs } from '../services/employeeService';
import { Lead, Conversation } from '../types';
import { LeadDetailsModal } from '../components/leads/LeadDetailsModal';
import { Mic, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../components/common/Button';

interface DashboardProps {
  onNavigate: (page: PageId, extraId?: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [followUpsCount, setFollowUpsCount] = useState(8);
  const [handoffsCount, setHandoffsCount] = useState(3);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    getLeads().then(setLeads);
    getConversations().then(setConversations);
    getFollowUps().then((fus) => setFollowUpsCount(fus.filter((f) => !f.completed).length));
    getHandoffs().then((hos) => setHandoffsCount(hos.filter((h) => h.status !== 'Resolved').length));
  }, []);

  const highPriorityCount = leads.filter((l) => l.priority === 'High').length;

  const handleSelectLeadById = (id: string) => {
    const lead = leads.find((l) => l.id === id);
    if (lead) {
      setSelectedLead(lead);
    }
  };

  const handleSelectConversation = (conv: Conversation) => {
    if (conv.requiresHandoff) {
      onNavigate('handoffs', conv.id);
    } else {
      // Find matching lead or open conversations
      const match = leads.find((l) => l.customerName === conv.customerName);
      if (match) setSelectedLead(match);
      else onNavigate('conversations', conv.id);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Good morning, Arun.
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Here's what needs your attention today across voice, email, and follow-ups.
          </p>
        </div>

        {/* Quick Action Button for Voice Assistant */}
        <Button
          size="md"
          variant="primary"
          icon={<Mic className="w-4 h-4 text-rose-400" />}
          onClick={() => onNavigate('voice')}
        >
          Record Voice Call
        </Button>
      </div>

      {/* 4 Summary Stats */}
      <StatCards
        onNavigate={onNavigate}
        totalLeads={leads.length || 42}
        followUpsCount={followUpsCount}
        highPriorityCount={highPriorityCount || 5}
        handoffsCount={handoffsCount}
      />

      {/* Main Grid: Needs Attention & Recent Conversations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Needs Attention Card */}
        <NeedsAttentionList
          leads={leads}
          onSelectLead={handleSelectLeadById}
          onViewAllLeads={() => onNavigate('leads')}
        />

        {/* Recent Conversations Card */}
        <RecentConversationsList
          conversations={conversations}
          onSelectConversation={handleSelectConversation}
          onViewAllConversations={() => onNavigate('conversations')}
        />
      </div>

      {/* Bottom Proactive Assistant Strip */}
      <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-neutral-900 to-neutral-800 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-amber-300 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">
              AI Sales Intelligence Active
            </h4>
            <p className="text-xs text-neutral-300 mt-0.5">
              Listening to incoming regional calls and generating high-converting follow-up actions.
            </p>
          </div>
        </div>

        <Button
          size="sm"
          variant="outline"
          className="bg-white text-black hover:bg-neutral-100 border-none shrink-0"
          onClick={() => onNavigate('insights')}
          icon={<ArrowRight className="w-3.5 h-3.5" />}
        >
          View Sales Analytics
        </Button>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailsModal
          lead={selectedLead}
          isOpen={Boolean(selectedLead)}
          onClose={() => setSelectedLead(null)}
          onUpdateStatus={(id, status) => {
            setLeads((prev) =>
              prev.map((l) => (l.id === id ? { ...l, status } : l))
            );
            setSelectedLead(null);
          }}
        />
      )}
    </div>
  );
};
