import React, { useState } from 'react';
import { FollowUpItem } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { GenerateMessageModal } from './GenerateMessageModal';
import { Send, Check, Clock, AlertTriangle, Sparkles, CheckCircle2 } from 'lucide-react';

interface FollowUpCardProps {
  followUp: FollowUpItem;
  onToggleComplete: (id: string) => void;
}

export const FollowUpCard: React.FC<FollowUpCardProps> = ({
  followUp,
  onToggleComplete,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getDueBadge = (category: string) => {
    switch (category) {
      case 'overdue':
        return (
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
            OVERDUE
          </span>
        );
      case 'today':
        return (
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            TODAY
          </span>
        );
      case 'upcoming':
        return (
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200">
            UPCOMING
          </span>
        );
      case 'completed':
        return (
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            COMPLETED
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div
        className={`bg-white rounded-2xl border transition-all duration-200 p-5 sm:p-6 shadow-2xs ${
          followUp.completed
            ? 'opacity-70 border-neutral-200 bg-neutral-50/50'
            : 'border-neutral-200/80 hover:border-neutral-300'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-neutral-100 mb-3">
          <div className="flex items-center gap-2">
            {getDueBadge(followUp.dueCategory)}
            <span className="text-xs text-neutral-400 font-medium">{followUp.dueDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="priority" priority={followUp.priority} />
          </div>
        </div>

        {/* Customer & Product */}
        <div className="mb-2">
          <h4 className="text-base font-bold text-[#1D1D1F] tracking-tight">
            {followUp.customerName}
          </h4>
          <p className="text-xs font-medium text-neutral-600 mt-0.5">{followUp.product}</p>
        </div>

        {/* Reason */}
        <div className="text-xs text-neutral-600 mb-3 leading-relaxed">
          <span className="font-semibold text-neutral-800">Reason: </span>
          {followUp.reason}
        </div>

        {/* Next Action Box */}
        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/80 mb-4">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-1">
            <Sparkles className="w-3 h-3 text-neutral-700" />
            <span>Next Action</span>
          </div>
          <p className="text-xs font-medium text-neutral-900 leading-snug">
            {followUp.nextAction}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <Button
            size="sm"
            variant="outline"
            icon={<Send className="w-3.5 h-3.5 text-neutral-600" />}
            onClick={() => setIsModalOpen(true)}
          >
            Generate Message
          </Button>

          <Button
            size="sm"
            variant={followUp.completed ? 'secondary' : 'primary'}
            icon={followUp.completed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Check className="w-3.5 h-3.5" />}
            onClick={() => onToggleComplete(followUp.id)}
          >
            {followUp.completed ? 'Completed' : 'Mark Complete'}
          </Button>
        </div>
      </div>

      {isModalOpen && (
        <GenerateMessageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          customerName={followUp.customerName}
          product={followUp.product}
          nextAction={followUp.nextAction}
          initialMessage={followUp.suggestedMessage}
        />
      )}
    </>
  );
};
