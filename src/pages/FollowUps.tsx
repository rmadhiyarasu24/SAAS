import React, { useState, useEffect } from 'react';
import { FollowUpItem } from '../types';
import { getFollowUps } from '../services/leadService';
import { FollowUpCard } from '../components/followups/FollowUpCard';
import { Button } from '../components/common/Button';
import { Clock, CheckCircle2, AlertCircle, Plus, Sparkles } from 'lucide-react';
import { Modal } from '../components/common/Modal';

type TabType = 'all' | 'overdue' | 'today' | 'upcoming' | 'completed';

export const FollowUps: React.FC = () => {
  const [followUps, setFollowUps] = useState<FollowUpItem[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New follow-up state
  const [customerName, setCustomerName] = useState('');
  const [product, setProduct] = useState('');
  const [reason, setReason] = useState('');
  const [nextAction, setNextAction] = useState('');

  useEffect(() => {
    getFollowUps().then(setFollowUps);
  }, []);

  const handleToggleComplete = (id: string) => {
    setFollowUps((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
              dueCategory: !item.completed ? 'completed' : 'today',
            }
          : item
      )
    );
  };

  const handleCreateFollowUp = () => {
    if (!customerName.trim() || !nextAction.trim()) return;

    const newItem: FollowUpItem = {
      id: `fu_${Date.now()}`,
      leadId: `lead_${Date.now()}`,
      customerName,
      product: product || 'General Inquiry',
      dueDate: 'Today',
      dueCategory: 'today',
      priority: 'HIGH',
      reason: reason || 'Scheduled follow-up contact',
      nextAction,
      suggestedMessage: `Hi ${customerName},\n\nFollowing up on our conversation regarding ${product}. ${nextAction}.\n\nBest regards,\nSAAS Sales Team`,
      completed: false,
    };

    setFollowUps((prev) => [newItem, ...prev]);
    setIsAddModalOpen(false);
    setCustomerName('');
    setProduct('');
    setReason('');
    setNextAction('');
  };

  const overdueCount = followUps.filter((f) => f.dueCategory === 'overdue' && !f.completed).length;
  const todayCount = followUps.filter((f) => f.dueCategory === 'today' && !f.completed).length;
  const upcomingCount = followUps.filter((f) => f.dueCategory === 'upcoming' && !f.completed).length;
  const completedCount = followUps.filter((f) => f.completed).length;

  const filteredFollowUps = followUps.filter((item) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'overdue') return item.dueCategory === 'overdue' && !item.completed;
    if (activeTab === 'today') return item.dueCategory === 'today' && !item.completed;
    if (activeTab === 'upcoming') return item.dueCategory === 'upcoming' && !item.completed;
    if (activeTab === 'completed') return item.completed;
    return true;
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Follow-Up Actions
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            AI-scheduled touchpoints to maximize deal closure velocity.
          </p>
        </div>

        <Button
          size="md"
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          Add Follow-Up
        </Button>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 p-1 bg-neutral-100/80 rounded-2xl w-fit border border-neutral-200/60 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'all'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          All ({followUps.length})
        </button>
        <button
          onClick={() => setActiveTab('overdue')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
            activeTab === 'overdue'
              ? 'bg-white text-rose-700 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <span>Overdue</span>
          {overdueCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-rose-100 text-rose-700 text-[10px] flex items-center justify-center font-bold">
              {overdueCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('today')}
          className={`px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all ${
            activeTab === 'today'
              ? 'bg-white text-amber-800 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <span>Today</span>
          {todayCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-amber-100 text-amber-800 text-[10px] flex items-center justify-center font-bold">
              {todayCount}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'upcoming'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Upcoming ({upcomingCount})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'completed'
              ? 'bg-white text-emerald-700 shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* Grid of Follow-Up Cards */}
      {filteredFollowUps.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-neutral-200/80">
          <CheckCircle2 className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
          <h4 className="text-sm font-semibold text-[#1D1D1F]">All caught up!</h4>
          <p className="text-xs text-neutral-400 mt-1">
            No follow-ups pending in this category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFollowUps.map((item) => (
            <FollowUpCard
              key={item.id}
              followUp={item}
              onToggleComplete={handleToggleComplete}
            />
          ))}
        </div>
      )}

      {/* Add Follow-Up Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Schedule Follow-Up"
          subtitle="Create an action item for your sales pipeline"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="e.g. Rahul Kumar"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Product
              </label>
              <input
                type="text"
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder="e.g. iPhone 15 / Enterprise ERP"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Reason
              </label>
              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Customer requested exchange price valuation"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Next Best Action
              </label>
              <textarea
                rows={3}
                value={nextAction}
                onChange={(e) => setNextAction(e.target.value)}
                placeholder="e.g. Provide exchange value and send final price breakdown."
                className="w-full p-3 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black font-sans"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
              <Button variant="outline" size="md" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleCreateFollowUp}>
                Save Follow-Up
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
