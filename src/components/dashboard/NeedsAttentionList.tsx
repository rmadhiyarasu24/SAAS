import React, { useState } from 'react';
import { Lead } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ArrowRight, Sparkles, Send, Check } from 'lucide-react';
import { GenerateMessageModal } from '../followups/GenerateMessageModal';

interface NeedsAttentionListProps {
  leads: Lead[];
  onSelectLead: (leadId: string) => void;
  onViewAllLeads: () => void;
}

export const NeedsAttentionList: React.FC<NeedsAttentionListProps> = ({
  leads,
  onSelectLead,
  onViewAllLeads,
}) => {
  const [activeModalLead, setActiveModalLead] = useState<Lead | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const handleMarkComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedIds((prev) => [...prev, id]);
  };

  const priorityLeads = leads
    .filter((l) => !completedIds.includes(l.id))
    .slice(0, 3);

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/70 p-5 sm:p-6 shadow-2xs">
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F] tracking-tight">
            Needs Attention
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            Key prospects flagged for immediate follow-up
          </p>
        </div>
        <button
          onClick={onViewAllLeads}
          className="text-xs font-semibold text-neutral-600 hover:text-black flex items-center gap-1 transition-colors group"
        >
          <span>View all leads</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <div className="space-y-3.5">
        {priorityLeads.map((lead) => (
          <div
            key={lead.id}
            onClick={() => onSelectLead(lead.id)}
            className="p-4 rounded-xl border border-neutral-200/70 bg-[#FAFAFC] hover:bg-white hover:border-neutral-300 hover:shadow-xs transition-all duration-200 cursor-pointer"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm sm:text-base text-[#1D1D1F]">
                  {lead.customerName}
                </span>
                <span className="text-xs text-neutral-400">·</span>
                <span className="text-xs font-medium text-neutral-600">
                  {lead.product}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="priority" priority={lead.priority} />
                <span className="text-[11px] font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                  {lead.nextFollowUpDate}
                </span>
              </div>
            </div>

            {/* Reason */}
            <div className="text-xs text-neutral-600 mb-3 leading-relaxed">
              <span className="font-medium text-neutral-800">Reason: </span>
              {lead.reason}
            </div>

            {/* Next Best Action Card */}
            <div className="p-3 rounded-lg bg-white border border-neutral-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 mb-0.5">
                  <Sparkles className="w-3 h-3 text-neutral-700" />
                  <span>Next Best Action</span>
                </div>
                <p className="text-xs font-medium text-[#1D1D1F] leading-snug">
                  {lead.nextBestAction}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <Button
                  size="sm"
                  variant="outline"
                  icon={<Send className="w-3 h-3 text-neutral-600" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveModalLead(lead);
                  }}
                >
                  Generate Message
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  icon={<Check className="w-3.5 h-3.5 text-neutral-500" />}
                  onClick={(e) => handleMarkComplete(lead.id, e)}
                  title="Mark action complete"
                >
                  Done
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeModalLead && (
        <GenerateMessageModal
          isOpen={Boolean(activeModalLead)}
          onClose={() => setActiveModalLead(null)}
          customerName={activeModalLead.customerName}
          product={activeModalLead.product}
          nextAction={activeModalLead.nextBestAction}
          initialMessage={activeModalLead.suggestedMessage}
        />
      )}
    </div>
  );
};
