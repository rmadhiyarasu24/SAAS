import React, { useState } from 'react';
import { EmailAnalysisResult } from '../../types';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Copy, Check, RefreshCw, Edit3, RotateCcw, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface EmailReplyGeneratorProps {
  analysis: EmailAnalysisResult;
  onReset: () => void;
}

export const EmailReplyGenerator: React.FC<EmailReplyGeneratorProps> = ({
  analysis,
  onReset,
}) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [replyText, setReplyText] = useState(analysis.suggestedReply);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isDispatchedNote, setIsDispatchedNote] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(replyText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setReplyText(
        `Hi ${analysis.customerName.split(' ')[0]},\n\nThank you for reaching out regarding the ${analysis.product}.\n\nI have reviewed your timeline for ${analysis.timeline} and confirmed our available inventory and promotional pricing bundle.\n\nWould you prefer a quick phone call or shall I send the PDF breakdown over email?\n\nBest regards,\nArun Kumar\nSales Representative`
      );
      setIsRegenerating(false);
    }, 600);
  };

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-100 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
              AI Analysis
            </h3>
          </div>
          <p className="text-xs text-neutral-500 mt-0.5">
            Email parsed for commercial intent, timeline, and customer requirements
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={onReset} icon={<RotateCcw className="w-3.5 h-3.5" />}>
          Analyze Another Email
        </Button>
      </div>

      {/* Analysis Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Intent
          </span>
          <span className="text-sm font-bold text-[#1D1D1F] truncate block">{analysis.intent}</span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Purchase Intent
          </span>
          <Badge variant="intent" intent={analysis.purchaseIntent} />
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Priority
          </span>
          <Badge variant="priority" priority={analysis.priority} />
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Follow-Up
          </span>
          <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md inline-block">
            Required
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60 col-span-2 sm:col-span-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Customer & Product
          </span>
          <span className="text-sm font-bold text-[#1D1D1F]">
            {analysis.customerName} · <span className="text-neutral-600 font-normal">{analysis.product}</span>
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60 col-span-2 sm:col-span-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-1">
            Purchase Timeline
          </span>
          <span className="text-sm font-semibold text-emerald-700">{analysis.timeline}</span>
        </div>
      </div>

      {/* Suggested Reply Card */}
      <div className="p-6 rounded-2xl bg-[#FAFAFC] border border-neutral-200/80 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-neutral-700" />
            <h4 className="text-sm font-semibold text-[#1D1D1F]">Suggested Reply</h4>
          </div>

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
              onClick={() => setIsEditing(!isEditing)}
            >
              {isEditing ? 'Save' : 'Edit'}
            </Button>
          </div>
        </div>

        {isEditing ? (
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={7}
            className="w-full p-4 rounded-xl border border-neutral-300 bg-white text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black leading-relaxed font-sans"
          />
        ) : (
          <div className="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs sm:text-sm text-[#1D1D1F] whitespace-pre-line leading-relaxed font-normal shadow-2xs">
            {replyText}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-[11px] text-neutral-400">
            * Frontend preview mode: Email draft can be copied or saved into your CRM.
          </p>

          <Button
            size="md"
            variant="primary"
            icon={<Copy className="w-3.5 h-3.5" />}
            onClick={handleCopy}
          >
            {copied ? 'Copied to Clipboard' : 'Copy Reply'}
          </Button>
        </div>
      </div>
    </div>
  );
};
