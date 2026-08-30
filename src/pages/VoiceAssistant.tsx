import React, { useState } from 'react';
import { VoiceRecorder } from '../components/voice/VoiceRecorder';
import { AnalysisResultCard } from '../components/voice/AnalysisResultCard';
import { LowConfidenceHandoff } from '../components/voice/LowConfidenceHandoff';
import { VoiceAnalysisPayload, VoiceAnalysisResult } from '../types';
import { analyzeVoiceRecording } from '../services/aiService';
import { recordConversation } from '../services/conversationService';
import { addLead } from '../services/leadService';
import { addHandoff } from '../services/employeeService';
import { PageId } from '../components/layout/Sidebar';
import { Sparkles } from 'lucide-react';

interface VoiceAssistantProps {
  onNavigate: (page: PageId, extraId?: string) => void;
}

export const VoiceAssistant: React.FC<VoiceAssistantProps> = ({ onNavigate }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('Auto Detect');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<VoiceAnalysisResult | null>(null);

  const handleAnalyze = async (payload: VoiceAnalysisPayload) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    const steps = [
      'SAAS is listening...',
      'Detecting language...',
      'Transcribing conversation...',
      'Understanding intent...',
      'Finding follow-up opportunities...',
    ];

    for (let i = 0; i < steps.length; i++) {
      setAnalysisStep(steps[i]);
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    const result = await analyzeVoiceRecording(payload);

    // 1. Record in Conversations / All Logs
    const isHandoffNeeded = !result.isConfident;
    await recordConversation({
      channel: 'voice',
      customerName: result.customerName,
      language: result.detectedLanguage,
      product: result.product,
      budget: result.budget,
      intent: result.nextBestAction || 'Voice Call Inquiry',
      purchaseIntent: result.purchaseIntent,
      priority: result.priority,
      confidence: result.confidenceScore,
      sentiment: result.sentiment,
      snippet: result.summary,
      requiresHandoff: isHandoffNeeded,
      handoffReason: result.unclearReason,
      assignedEmployeeId: result.recommendedEmployee?.id,
      assignedEmployeeName: result.recommendedEmployee?.name,
      summary: result.summary,
      requirements: result.requirements,
      concerns: result.concerns,
      nextBestAction: result.nextBestAction,
      suggestedFollowUp: result.suggestedFollowUp,
      duration: payload.audioDuration || '02:30',
    });

    // 2. Add Lead if confident
    if (result.isConfident) {
      await addLead({
        customerName: result.customerName,
        product: result.product,
        budget: result.budget,
        intent: result.nextBestAction || 'Voice Call Inquiry',
        purchaseIntent: result.purchaseIntent,
        priority: result.priority,
        sentiment: result.sentiment,
        requirements: result.requirements,
        concerns: result.concerns,
        nextBestAction: result.nextBestAction,
        suggestedMessage: result.suggestedFollowUp,
      });
    }

    // 3. Add to Handoffs if low confidence
    if (isHandoffNeeded) {
      await addHandoff({
        customerName: result.customerName,
        channel: 'voice',
        language: result.detectedLanguage,
        confidenceScore: result.confidenceScore,
        reason: result.unclearReason || 'Acoustic background distortion',
        assignedEmployeeId: result.recommendedEmployee?.id,
        assignedEmployeeName: result.recommendedEmployee?.name,
        audioSnippetText: result.summary,
        unclearNotes: result.unclearReason || 'Acoustic background traffic distortion. SAAS will not guess what the customer said.',
      });
    }

    setAnalysisResult(result);
    setIsAnalyzing(false);
    setAnalysisStep('');
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="text-left">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
          Voice Assistant
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Record a conversation. SAAS will listen, understand, and extract what matters.
        </p>
      </div>

      {/* Main Content Area */}
      {!analysisResult && !isAnalyzing && (
        <VoiceRecorder
          onAnalyze={handleAnalyze}
          isAnalyzing={isAnalyzing}
          selectedLanguage={selectedLanguage}
          onLanguageChange={setSelectedLanguage}
        />
      )}

      {/* Progress Screen */}
      {isAnalyzing && (
        <div className="bg-white rounded-3xl border border-neutral-200/80 p-12 sm:p-16 shadow-sm max-w-xl mx-auto text-center space-y-6 animate-in fade-in duration-200">
          <div className="relative mx-auto w-16 h-16 rounded-2xl bg-neutral-50 border border-neutral-200 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-neutral-700 animate-spin" />
          </div>

          <div>
            <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F] tracking-tight">
              Processing Audio Intelligence
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-2 font-mono h-6 animate-pulse">
              {analysisStep}
            </p>
          </div>

          <div className="w-48 h-1 bg-neutral-100 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-neutral-900 rounded-full animate-progress" />
          </div>
        </div>
      )}

      {/* Result: High Confidence vs Low Confidence Handoff */}
      {analysisResult && (
        <>
          {!analysisResult.isConfident ? (
            <LowConfidenceHandoff
              result={analysisResult}
              onReset={handleReset}
              onNavigateToHandoffs={() => onNavigate('handoffs')}
            />
          ) : (
            <AnalysisResultCard
              result={analysisResult}
              onReset={handleReset}
            />
          )}
        </>
      )}
    </div>
  );
};
