import React, { useState } from 'react';
import { EmailAnalyzer } from '../components/email/EmailAnalyzer';
import { EmailReplyGenerator } from '../components/email/EmailReplyGenerator';
import { EmailAnalysisResult } from '../types';
import { recordConversation } from '../services/conversationService';
import { addLead } from '../services/leadService';
import { PageId } from '../components/layout/Sidebar';

interface EmailIntelligenceProps {
  onNavigate: (page: PageId, extraId?: string) => void;
}

export const EmailIntelligence: React.FC<EmailIntelligenceProps> = ({ onNavigate }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<EmailAnalysisResult | null>(null);

  const handleAnalyzed = async (result: EmailAnalysisResult, originalSubject: string, originalBody: string) => {
    // 1. Record email conversation in All Logs
    await recordConversation({
      channel: 'email',
      customerName: result.customerName,
      language: 'English',
      product: result.product,
      budget: result.budget,
      intent: result.intent,
      purchaseIntent: result.purchaseIntent,
      priority: result.priority,
      confidence: 96,
      snippet: originalBody.length > 150 ? originalBody.substring(0, 150) + '...' : originalBody,
      rawContent: originalBody,
      summary: `Inbound customer email regarding ${result.product} (${result.intent}). Budget: ${result.budget}. Timeline: ${result.timeline}`,
      requirements: result.requirements,
      concerns: result.concerns,
      nextBestAction: `Reply via email: ${result.intent}`,
      suggestedFollowUp: result.suggestedReply,
    });

    // 2. Add lead to lead pipeline
    await addLead({
      customerName: result.customerName,
      product: result.product,
      budget: result.budget,
      intent: result.intent,
      purchaseIntent: result.purchaseIntent,
      priority: result.priority,
      requirements: result.requirements,
      concerns: result.concerns,
      nextBestAction: `Send proposal & answer ${result.intent}`,
      suggestedMessage: result.suggestedReply,
    });

    setAnalysisResult(result);
  };

  const handleReset = () => {
    setAnalysisResult(null);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="text-left">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
          Email Intelligence
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Understand what your customers are asking for and draft high-conversion replies.
        </p>
      </div>

      {!analysisResult ? (
        <EmailAnalyzer
          onAnalyzed={handleAnalyzed}
          isAnalyzing={isAnalyzing}
        />
      ) : (
        <EmailReplyGenerator
          analysis={analysisResult}
          onReset={handleReset}
        />
      )}
    </div>
  );
};
