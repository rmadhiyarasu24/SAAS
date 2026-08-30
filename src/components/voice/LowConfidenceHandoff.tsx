import React, { useState } from 'react';
import { VoiceAnalysisResult, Employee } from '../../types';
import { Button } from '../common/Button';
import { initialEmployees } from '../../data/mockData';
import {
  AlertTriangle,
  CheckCircle2,
  Send,
  UserCheck,
  RotateCcw,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { EmployeeRoutingModal } from '../handoff/EmployeeRoutingModal';

interface LowConfidenceHandoffProps {
  result: VoiceAnalysisResult;
  onReset: () => void;
  onNavigateToHandoffs?: () => void;
}

export const LowConfidenceHandoff: React.FC<LowConfidenceHandoffProps> = ({
  result,
  onReset,
  onNavigateToHandoffs,
}) => {
  const [isForwarded, setIsForwarded] = useState(false);
  const [assignedEmployee, setAssignedEmployee] = useState<Employee>(
    result.recommendedEmployee || initialEmployees[0]
  );
  const [isRoutingModalOpen, setIsRoutingModalOpen] = useState(false);

  const handleForward = (emp?: Employee) => {
    if (emp) setAssignedEmployee(emp);
    setIsForwarded(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-amber-200/80 p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-200">
      {!isForwarded ? (
        <>
          {/* Header Callout */}
          <div className="text-center max-w-xl mx-auto space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto shadow-2xs">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
              SAAS needs a little human help.
            </h3>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              We detected <span className="font-semibold text-neutral-900">{result.detectedLanguage}</span>, but the recording could not be understood reliably due to acoustic distortion or heavy noise.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              <span>Confidence: Low ({result.confidenceScore}%)</span>
            </div>

            <p className="text-xs text-neutral-500 font-medium italic pt-1">
              SAAS will not guess what the customer said.
            </p>
          </div>

          {/* Recommended Employee Card */}
          <div className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 max-w-lg mx-auto">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-3">
              Recommended Regional Employee
            </span>

            <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-neutral-200/80 shadow-2xs">
              <div className="flex items-center gap-3">
                <img
                  src={assignedEmployee.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                  alt={assignedEmployee.name}
                  className="w-10 h-10 rounded-full object-cover ring-1 ring-black/5"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#1D1D1F]">{assignedEmployee.name}</h4>
                  <p className="text-xs text-neutral-500">
                    {assignedEmployee.languages.join(' · ')} · {assignedEmployee.department}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Available
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsRoutingModalOpen(true)}
                className="text-xs font-medium text-neutral-600 hover:text-black underline underline-offset-2"
              >
                Change
              </button>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                icon={<Send className="w-4 h-4 text-white" />}
                onClick={() => handleForward()}
              >
                Forward to {assignedEmployee.name.split(' ')[0]}
              </Button>
            </div>
          </div>

          {/* Why Section */}
          <div className="p-4 rounded-xl bg-[#FAFAFC] border border-neutral-200/60 text-left max-w-lg mx-auto">
            <span className="text-[11px] font-bold text-neutral-700 block mb-1">
              Why was this flagged?
            </span>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {result.unclearReason ||
                'Several parts of the recording could not be reliably transcribed because of unclear audio and ambient noise.'}
            </p>
          </div>

          <div className="text-center pt-2">
            <Button variant="ghost" size="sm" icon={<RotateCcw className="w-3.5 h-3.5" />} onClick={onReset}>
              Try another recording
            </Button>
          </div>
        </>
      ) : (
        /* Forwarded Confirmation State */
        <div className="text-center max-w-md mx-auto py-6 space-y-6 animate-in fade-in duration-200">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-2xs">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#1D1D1F] tracking-tight">
              ✓ Conversation Forwarded
            </h3>
            <p className="text-xs text-neutral-500 mt-1">
              The customer recording has been safely transferred to human review.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-left space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Assigned To:</span>
              <span className="font-semibold text-neutral-900">{assignedEmployee.name}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Detected Language:</span>
              <span className="font-semibold text-neutral-900">{result.detectedLanguage}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-neutral-500">Status:</span>
              <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                Waiting for Human Review
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {onNavigateToHandoffs && (
              <Button
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={onNavigateToHandoffs}
              >
                Go to Human Handoffs
              </Button>
            )}
            <Button
              variant="outline"
              size="md"
              className="w-full sm:w-auto"
              onClick={onReset}
            >
              Analyze Another Call
            </Button>
          </div>
        </div>
      )}

      {/* Employee Routing Selection Modal */}
      {isRoutingModalOpen && (
        <EmployeeRoutingModal
          isOpen={isRoutingModalOpen}
          onClose={() => setIsRoutingModalOpen(false)}
          detectedLanguage={result.detectedLanguage}
          onAssign={(emp) => {
            setAssignedEmployee(emp);
            setIsRoutingModalOpen(false);
          }}
        />
      )}
    </div>
  );
};
