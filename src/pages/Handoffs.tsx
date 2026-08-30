import React, { useState, useEffect } from 'react';
import { HumanHandoffItem, Employee } from '../types';
import { getHandoffs } from '../services/employeeService';
import { HandoffCard } from '../components/handoff/HandoffCard';
import { EmployeeRoutingModal } from '../components/handoff/EmployeeRoutingModal';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { AlertTriangle, CheckCircle2, ShieldCheck, Play, Users, Send } from 'lucide-react';

export const Handoffs: React.FC = () => {
  const [handoffs, setHandoffs] = useState<HumanHandoffItem[]>([]);
  const [activeTab, setActiveTab] = useState<'all' | 'needs_review' | 'assigned' | 'resolved'>('all');
  const [activeModalItem, setActiveModalItem] = useState<HumanHandoffItem | null>(null);
  const [routingItem, setRoutingItem] = useState<HumanHandoffItem | null>(null);

  useEffect(() => {
    getHandoffs().then(setHandoffs);
  }, []);

  const handleResolve = (id: string) => {
    setHandoffs((prev) =>
      prev.map((h) => (h.id === id ? { ...h, status: 'Resolved' } : h))
    );
  };

  const handleAssignEmployee = (emp: Employee) => {
    if (!routingItem) return;
    setHandoffs((prev) =>
      prev.map((h) =>
        h.id === routingItem.id
          ? {
              ...h,
              assignedEmployeeId: emp.id,
              assignedEmployeeName: emp.name,
              status: 'Assigned',
            }
          : h
      )
    );
    setRoutingItem(null);
  };

  const needsReviewCount = handoffs.filter((h) => h.status === 'Waiting for Review').length;
  const assignedCount = handoffs.filter((h) => h.status === 'Assigned').length;
  const resolvedCount = handoffs.filter((h) => h.status === 'Resolved').length;

  const filteredHandoffs = handoffs.filter((h) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'needs_review') return h.status === 'Waiting for Review';
    if (activeTab === 'assigned') return h.status === 'Assigned';
    if (activeTab === 'resolved') return h.status === 'Resolved';
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header & Core Philosophy Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Human Handoffs
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            When AI isn't confident, the right person takes over.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
          <ShieldCheck className="w-4 h-4 text-amber-600" />
          <span>Zero-Guesswork Safety Active</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 p-1 bg-neutral-100/80 rounded-2xl w-fit border border-neutral-200/60 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'all'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          All Handoffs ({handoffs.length})
        </button>
        <button
          onClick={() => setActiveTab('needs_review')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
            activeTab === 'needs_review'
              ? 'bg-white text-amber-800 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <span>Waiting for Review</span>
          {needsReviewCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 text-[10px] flex items-center justify-center font-bold">
              {needsReviewCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('assigned')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'assigned'
              ? 'bg-white text-sky-800 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Assigned ({assignedCount})
        </button>
        <button
          onClick={() => setActiveTab('resolved')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'resolved'
              ? 'bg-white text-emerald-800 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Resolved ({resolvedCount})
        </button>
      </div>

      {/* List of Handoffs */}
      {filteredHandoffs.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-neutral-200/80">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-[#1D1D1F]">No unhandled handoffs</h4>
          <p className="text-xs text-neutral-400 mt-1">
            All low-confidence conversations have been verified or resolved.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHandoffs.map((handoff) => (
            <HandoffCard
              key={handoff.id}
              handoff={handoff}
              onOpenConversation={(h) => setActiveModalItem(h)}
              onResolve={handleResolve}
            />
          ))}
        </div>
      )}

      {/* Detailed Modal for reviewing low-confidence audio */}
      {activeModalItem && (
        <Modal
          isOpen={Boolean(activeModalItem)}
          onClose={() => setActiveModalItem(null)}
          title={`${activeModalItem.language} Conversation Review`}
          subtitle={`Customer: ${activeModalItem.customerName} · Confidence: ${activeModalItem.confidenceScore}%`}
          maxWidth="lg"
        >
          <div className="space-y-5">
            {/* Warning strip */}
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>SAAS Safety Handoff Policy:</span>
              </div>
              <p>
                SAAS did not infer or auto-generate customer commitments because acoustic clarity was below confidence threshold.
              </p>
            </div>

            {/* Audio playback mock */}
            <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold text-neutral-800 block">Raw Audio File</span>
                <span className="text-[11px] text-neutral-400">Duration: 01:15 · Captured via phone call</span>
              </div>
              <Button size="sm" variant="outline" icon={<Play className="w-3.5 h-3.5" />}>
                Play Audio
              </Button>
            </div>

            {/* Diagnostic Details */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-neutral-100">
                <span className="text-neutral-500">Detected Language:</span>
                <span className="font-semibold text-neutral-900">{activeModalItem.language}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-neutral-100">
                <span className="text-neutral-500">Current Assigned Specialist:</span>
                <span className="font-semibold text-neutral-900">
                  {activeModalItem.assignedEmployeeName || 'Unassigned'}
                </span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-neutral-100">
                <span className="text-neutral-500">Trigger Reason:</span>
                <span className="font-medium text-rose-600">{activeModalItem.reason}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-50 text-xs text-neutral-600 leading-relaxed">
              <span className="font-semibold text-neutral-800 block mb-1">Human Notes / Diagnostic:</span>
              <p>{activeModalItem.unclearNotes}</p>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100">
              <Button
                variant="outline"
                size="sm"
                icon={<Users className="w-3.5 h-3.5" />}
                onClick={() => {
                  setRoutingItem(activeModalItem);
                  setActiveModalItem(null);
                }}
              >
                Re-assign Specialist
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  icon={<CheckCircle2 className="w-3.5 h-3.5" />}
                  onClick={() => {
                    handleResolve(activeModalItem.id);
                    setActiveModalItem(null);
                  }}
                >
                  Mark as Reviewed & Resolved
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Employee Routing Modal */}
      {routingItem && (
        <EmployeeRoutingModal
          isOpen={Boolean(routingItem)}
          onClose={() => setRoutingItem(null)}
          detectedLanguage={routingItem.language}
          onAssign={handleAssignEmployee}
        />
      )}
    </div>
  );
};
