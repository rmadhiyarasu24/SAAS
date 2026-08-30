import React, { useState } from 'react';
import { VoiceAnalysisResult } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { ConfidenceIndicator } from '../common/ConfidenceIndicator';
import {
  CheckCircle,
  Copy,
  Check,
  RefreshCw,
  Edit3,
  Sparkles,
  Send,
  User,
  Package,
  IndianRupee,
  Flame,
  Smile,
  ShieldAlert,
} from 'lucide-react';
import { GenerateMessageModal } from '../followups/GenerateMessageModal';

interface AnalysisResultCardProps {
  result: VoiceAnalysisResult;
  onReset: () => void;
}

export const AnalysisResultCard: React.FC<AnalysisResultCardProps> = ({
  result,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditingFollowUp, setIsEditingFollowUp] = useState(false);
  const [followUpText, setFollowUpText] = useState(result.suggestedFollowUp);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(followUpText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setFollowUpText(
        `Hi ${result.customerName.split(' ')[0]},\n\nFollowing up on our conversation regarding the ${result.product}. I have calculated the maximum exchange value for your old phone and applied our special weekend discount.\n\nShall I send the quotation and payment link over WhatsApp?`
      );
      setIsRegenerating(false);
    }, 600);
  };

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-100 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
              Conversation Analysis
            </h3>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Voice recording transcribed & processed via SAAS Intelligence
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="confidence" confidence={result.confidenceScore} size="md" />
          <Button variant="outline" size="sm" onClick={onReset}>
            Analyze Another Call
          </Button>
        </div>
      </div>

      {/* High-level Intelligence Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Language
          </span>
          <span className="text-sm font-bold text-[#1D1D1F]">{result.detectedLanguage}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Customer
          </span>
          <span className="text-sm font-bold text-[#1D1D1F] truncate block">{result.customerName}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Product
          </span>
          <span className="text-sm font-bold text-[#1D1D1F] truncate block">{result.product}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Budget
          </span>
          <span className="text-sm font-bold text-neutral-900">{result.budget}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Purchase Intent
          </span>
          <Badge variant="intent" intent={result.purchaseIntent} />
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Priority
          </span>
          <Badge variant="priority" priority={result.priority} />
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Sentiment
          </span>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
            {result.sentiment}
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Confidence
          </span>
          <span className="text-sm font-bold text-emerald-700">{result.confidenceScore}%</span>
        </div>
      </div>

      {/* AI Summary */}
      <div className="p-5 rounded-2xl bg-[#FAFAFC] border border-neutral-200/80">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-neutral-700" />
          <span>AI Summary</span>
        </div>
        <p className="text-sm text-[#1D1D1F] leading-relaxed font-normal">
          {result.summary}
        </p>
      </div>

      {/* Two column: Customer Requirements & Customer Concerns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Requirements */}
        <div className="p-5 rounded-2xl bg-white border border-neutral-200/80">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
            Customer Requirements
          </h4>
          <ul className="space-y-2 text-xs text-[#1D1D1F]">
            {result.requirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Concerns */}
        <div className="p-5 rounded-2xl bg-white border border-neutral-200/80">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
            Customer Concerns
          </h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            {result.concerns.map((concern, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                <span>{concern}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Next Best Action - Visually Prominent */}
      <div className="p-6 rounded-2xl bg-[#1D1D1F] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Next Best Action
          </span>
          <p className="text-sm sm:text-base font-medium text-neutral-100 leading-snug">
            {result.nextBestAction}
          </p>
        </div>
        <Button
          size="md"
          variant="outline"
          className="bg-white text-black hover:bg-neutral-100 border-none shrink-0"
          icon={<Send className="w-3.5 h-3.5 text-black" />}
          onClick={() => setIsModalOpen(true)}
        >
          Generate Follow-Up
        </Button>
      </div>

      {/* Suggested Follow-Up Message */}
      <div className="p-5 rounded-2xl bg-[#FAFAFC] border border-neutral-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Suggested Follow-Up
          </h4>
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="ghost"
              icon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              icon={<RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />}
              onClick={handleRegenerate}
            >
              Regenerate
            </Button>
            <Button
              size="sm"
              variant="ghost"
              icon={<Edit3 className="w-3.5 h-3.5" />}
              onClick={() => setIsEditingFollowUp(!isEditingFollowUp)}
            >
              {isEditingFollowUp ? 'Done' : 'Edit'}
            </Button>
          </div>
        </div>

        {isEditingFollowUp ? (
          <textarea
            value={followUpText}
            onChange={(e) => setFollowUpText(e.target.value)}
            rows={5}
            className="w-full p-3 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black leading-relaxed font-sans"
          />
        ) : (
          <div className="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs sm:text-sm text-[#1D1D1F] whitespace-pre-line leading-relaxed font-normal">
            {followUpText}
          </div>
        )}
      </div>

      {/* Modal for Follow up dispatch */}
      {isModalOpen && (
        <GenerateMessageModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          customerName={result.customerName}
          product={result.product}
          nextAction={result.nextBestAction}
          initialMessage={followUpText}
        />
      )}
    </div>
  );
};
