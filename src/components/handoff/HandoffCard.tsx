import React, { useState } from 'react';
import { HumanHandoffItem } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Mic, Mail, MessageSquare, AlertTriangle, CheckCircle2, User, ArrowRight, Play } from 'lucide-react';
import { Modal } from '../common/Modal';

interface HandoffCardProps {
  handoff: HumanHandoffItem;
  onOpenConversation: (handoff: HumanHandoffItem) => void;
  onResolve?: (handoffId: string) => void;
}

export const HandoffCard: React.FC<HandoffCardProps> = ({
  handoff,
  onOpenConversation,
  onResolve,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'voice':
        return <Mic className="w-3.5 h-3.5 text-neutral-600" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5 text-neutral-600" />;
      case 'text':
        return <MessageSquare className="w-3.5 h-3.5 text-neutral-600" />;
      default:
        return <Mic className="w-3.5 h-3.5 text-neutral-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Waiting for Review':
        return (
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            Waiting for Review
          </span>
        );
      case 'Assigned':
        return (
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
            Assigned
          </span>
        );
      case 'Resolved':
        return (
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            Resolved
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/80 p-5 sm:p-6 shadow-2xs hover:border-neutral-300 transition-all">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-neutral-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-neutral-100">
              {getChannelIcon(handoff.channel)}
            </span>
            <h4 className="text-base font-semibold text-[#1D1D1F]">
              {handoff.language} Voice Conversation
            </h4>
          </div>
          <p className="text-xs text-neutral-400 mt-1">
            Recorded {handoff.date} at {handoff.time}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {getStatusBadge(handoff.status)}
          <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-600 border border-neutral-200">
            Confidence: {handoff.confidenceScore}% (Low)
          </span>
        </div>
      </div>

      {/* Grid of metadata */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 text-xs">
        <div>
          <span className="text-neutral-400 block mb-0.5">Customer:</span>
          <span className="font-semibold text-neutral-900">{handoff.customerName}</span>
        </div>
        <div>
          <span className="text-neutral-400 block mb-0.5">Language:</span>
          <span className="font-semibold text-neutral-900">{handoff.language}</span>
        </div>
        <div>
          <span className="text-neutral-400 block mb-0.5">Assigned To:</span>
          <span className="font-semibold text-neutral-900">
            {handoff.assignedEmployeeName || 'Unassigned'}
          </span>
        </div>
        <div>
          <span className="text-neutral-400 block mb-0.5">Reason:</span>
          <span className="font-medium text-rose-600 truncate block">{handoff.reason}</span>
        </div>
      </div>

      {/* Snippet / Unclear Notes */}
      <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60 mb-4 text-xs text-neutral-600 leading-relaxed">
        <p className="font-medium text-neutral-800 mb-1">Acoustic Assessment:</p>
        <p>{handoff.unclearNotes}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          onClick={() => {
            setIsPlaying(!isPlaying);
            setTimeout(() => setIsPlaying(false), 3000);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-black transition-colors"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{isPlaying ? 'Playing raw audio...' : 'Play Audio Snippet'}</span>
        </button>

        <div className="flex items-center gap-2">
          {handoff.status !== 'Resolved' && onResolve && (
            <Button
              variant="outline"
              size="sm"
              icon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              onClick={() => onResolve(handoff.id)}
            >
              Mark Resolved
            </Button>
          )}
          <Button
            variant="primary"
            size="sm"
            icon={<ArrowRight className="w-3.5 h-3.5" />}
            onClick={() => onOpenConversation(handoff)}
          >
            Open Conversation
          </Button>
        </div>
      </div>
    </div>
  );
};
