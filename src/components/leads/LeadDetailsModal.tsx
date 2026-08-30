import React, { useState } from 'react';
import { Lead } from '../../types';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { CustomerTimeline } from './CustomerTimeline';
import { GenerateMessageModal } from '../followups/GenerateMessageModal';
import {
  User,
  Phone,
  Mail,
  Building,
  DollarSign,
  Sparkles,
  Calendar,
  Send,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';

interface LeadDetailsModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus?: (leadId: string, status: any) => void;
}

export const LeadDetailsModal: React.FC<LeadDetailsModalProps> = ({
  lead,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  if (!lead) return null;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title={lead.customerName}
        subtitle={`${lead.product} · ${lead.budget || 'Custom Quote'}`}
        maxWidth="2xl"
      >
        <div className="space-y-6">
          {/* Section 1: AI Recommendation Callout */}
          <div className="p-4 rounded-2xl bg-[#1D1D1F] text-white flex items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block mb-0.5">
                AI Next Best Action
              </span>
              <p className="text-xs sm:text-sm font-medium text-neutral-100 leading-snug">
                {lead.nextBestAction}
              </p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="bg-white text-black hover:bg-neutral-100 border-none shrink-0"
              icon={<Send className="w-3 h-3 text-black" />}
              onClick={() => setIsMessageModalOpen(true)}
            >
              Generate Message
            </Button>
          </div>

          {/* Section 2: Grid of Customer Info & Sales Intelligence */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Customer Info Card */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Customer Details
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="font-semibold text-neutral-900">{lead.customerName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-neutral-700">{lead.customerPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-neutral-700">{lead.customerEmail}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-neutral-700">{lead.industry}</span>
                </div>
              </div>
            </div>

            {/* Sales Intelligence Card */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Sales Intelligence
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-neutral-400 block mb-0.5">Intent:</span>
                  <span className="font-semibold text-neutral-900">{lead.intent}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">Priority:</span>
                  <Badge variant="priority" priority={lead.priority} />
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">Purchase Intent:</span>
                  <Badge variant="intent" intent={lead.purchaseIntent} />
                </div>
                <div>
                  <span className="text-neutral-400 block mb-0.5">Sentiment:</span>
                  <span className="font-semibold text-emerald-700">{lead.sentiment}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Requirements & Concerns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-neutral-200/80">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2.5">
                Requirements
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-800">
                {lead.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-neutral-200/80">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2.5">
                Customer Concerns
              </h4>
              <ul className="space-y-1.5 text-xs text-neutral-700">
                {lead.concerns.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Section 4: Follow-Up Status */}
          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-neutral-400 block">Last Contact:</span>
                <span className="font-semibold text-neutral-800">{lead.lastContactDate}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">Next Follow-Up:</span>
                <span className="font-semibold text-rose-600">{lead.nextFollowUpDate}</span>
              </div>
              <div>
                <span className="text-neutral-400 block">Current Status:</span>
                <span className="font-semibold text-neutral-800">{lead.status}</span>
              </div>
            </div>

            {onUpdateStatus && (
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onUpdateStatus(lead.id, 'Contacted')}
                >
                  Mark Contacted
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={() => onUpdateStatus(lead.id, 'Closed Won')}
                >
                  Close Deal
                </Button>
              </div>
            )}
          </div>

          {/* Section 5: Customer Journey Timeline */}
          {lead.timeline && lead.timeline.length > 0 && (
            <div className="pt-2">
              <CustomerTimeline events={lead.timeline} />
            </div>
          )}
        </div>
      </Modal>

      {/* Message Modal */}
      {isMessageModalOpen && (
        <GenerateMessageModal
          isOpen={isMessageModalOpen}
          onClose={() => setIsMessageModalOpen(false)}
          customerName={lead.customerName}
          product={lead.product}
          nextAction={lead.nextBestAction}
          initialMessage={lead.suggestedMessage}
        />
      )}
    </>
  );
};
