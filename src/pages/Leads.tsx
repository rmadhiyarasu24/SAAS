import React, { useState, useEffect } from 'react';
import { Lead, Priority, LeadStatus, PurchaseIntent } from '../types';
import { getLeads, updateLeadStatus } from '../services/leadService';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { LeadDetailsModal } from '../components/leads/LeadDetailsModal';
import { Search, Plus, Filter, Users, ArrowRight, Eye, Phone, Mail } from 'lucide-react';
import { Modal } from '../components/common/Modal';

interface LeadsProps {
  initialSelectedLeadId?: string;
}

export const Leads: React.FC<LeadsProps> = ({ initialSelectedLeadId }) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<Priority | 'ALL'>('ALL');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New lead form state
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newProduct, setNewProduct] = useState('');
  const [newBudget, setNewBudget] = useState('');
  const [newPriority, setNewPriority] = useState<Priority>('HIGH');

  useEffect(() => {
    getLeads().then((data) => {
      setLeads(data);
      if (initialSelectedLeadId) {
        const match = data.find((l) => l.id === initialSelectedLeadId);
        if (match) setSelectedLead(match);
      }
    });
  }, [initialSelectedLeadId]);

  const handleUpdateStatus = async (leadId: string, status: LeadStatus) => {
    const updated = await updateLeadStatus(leadId, status);
    if (updated) {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? updated : l)));
      setSelectedLead(updated);
    }
  };

  const handleCreateLead = () => {
    if (!newCustomerName.trim() || !newProduct.trim()) return;

    const newLead: Lead = {
      id: `lead_${Date.now()}`,
      customerId: `cust_${Date.now()}`,
      customerName: newCustomerName,
      customerPhone: '+91 98400 12345',
      customerEmail: `${newCustomerName.toLowerCase().replace(/\s+/g, '')}@example.com`,
      product: newProduct,
      budget: newBudget || 'Custom Quotation',
      intent: 'New Inquiry',
      purchaseIntent: 'HIGH' as PurchaseIntent,
      priority: newPriority,
      sentiment: 'Positive',
      reason: 'Inbound customer inquiry logged via workspace',
      requirements: [newProduct, `Budget: ${newBudget || 'Flexible'}`],
      concerns: ['Availability and timeline'],
      nextBestAction: 'Send preliminary brochure and schedule introductory call.',
      suggestedMessage: `Hi ${newCustomerName},\n\nThank you for reaching out regarding ${newProduct}. I would love to share our pricing packages.\n\nBest regards,\nSAAS Sales Team`,
      lastContactDate: 'Today',
      nextFollowUpDate: 'Tomorrow',
      followUpCategory: 'today',
      status: 'New',
      industry: 'Enterprise Solutions',
      timeline: [
        {
          id: `t_${Date.now()}`,
          date: 'Today',
          title: 'Lead Created',
          channel: 'ai_analysis',
          description: 'Inbound prospect logged into SAAS workspace.',
        },
      ],
    };

    setLeads((prev) => [newLead, ...prev]);
    setIsAddModalOpen(false);
    setNewCustomerName('');
    setNewProduct('');
    setNewBudget('');
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.intent.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority =
      priorityFilter === 'ALL' || lead.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
            Leads & Prospects
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Prioritized sales pipeline extracted from voice, email, and messages.
          </p>
        </div>

        <Button
          size="md"
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          Add New Lead
        </Button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-2 bg-white rounded-2xl border border-neutral-200/80 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search customers, products, intent..."
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm text-[#1D1D1F] placeholder-neutral-400 focus:outline-none bg-transparent"
          />
        </div>

        {/* Priority Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 px-2">
          {(['ALL', 'HIGH', 'MEDIUM', 'LOW'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                priorityFilter === p
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {p === 'ALL' ? 'All Leads' : `${p} Priority`}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-100 bg-[#FAFAFC] text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                <th className="py-3.5 pl-6 font-medium">Customer</th>
                <th className="py-3.5 px-4 font-medium">Product / Budget</th>
                <th className="py-3.5 px-4 font-medium">Intent</th>
                <th className="py-3.5 px-4 font-medium">Priority</th>
                <th className="py-3.5 px-4 font-medium">Next Follow-Up</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 pr-6 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-neutral-400">
                    No leads found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="group hover:bg-[#FAFAFC] cursor-pointer transition-colors"
                  >
                    {/* Customer */}
                    <td className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-neutral-100 font-semibold text-neutral-700 flex items-center justify-center text-xs shrink-0">
                          {lead.customerName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-[#1D1D1F] group-hover:text-black">
                            {lead.customerName}
                          </div>
                          <div className="text-[11px] text-neutral-400">
                            {lead.customerPhone}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Product & Budget */}
                    <td className="py-4 px-4">
                      <div className="font-medium text-[#1D1D1F]">{lead.product}</div>
                      <div className="text-[11px] text-neutral-400">{lead.budget}</div>
                    </td>

                    {/* Intent */}
                    <td className="py-4 px-4">
                      <span className="font-medium text-neutral-700">{lead.intent}</span>
                    </td>

                    {/* Priority */}
                    <td className="py-4 px-4">
                      <Badge variant="priority" priority={lead.priority} />
                    </td>

                    {/* Next Follow-Up */}
                    <td className="py-4 px-4">
                      <span className="text-[11px] font-medium text-neutral-700">
                        {lead.nextFollowUpDate}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-neutral-100 text-neutral-700">
                        {lead.status}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-4 pr-6 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedLead(lead);
                        }}
                        className="p-1.5 rounded-lg text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadDetailsModal
          lead={selectedLead}
          isOpen={Boolean(selectedLead)}
          onClose={() => setSelectedLead(null)}
          onUpdateStatus={handleUpdateStatus}
        />
      )}

      {/* Add Lead Modal */}
      {isAddModalOpen && (
        <Modal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Create New Lead"
          subtitle="Add a new prospect to your SAAS workspace"
          maxWidth="md"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Customer Name
              </label>
              <input
                type="text"
                value={newCustomerName}
                onChange={(e) => setNewCustomerName(e.target.value)}
                placeholder="e.g. Ramesh Varma"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                Product or Service
              </label>
              <input
                type="text"
                value={newProduct}
                onChange={(e) => setNewProduct(e.target.value)}
                placeholder="e.g. iPhone 15 Pro Max / Cloud ERP"
                className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  Budget
                </label>
                <input
                  type="text"
                  value={newBudget}
                  onChange={(e) => setNewBudget(e.target.value)}
                  placeholder="e.g. ₹1,20,000"
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
                  Priority
                </label>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-200 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-black bg-white"
                >
                  <option value="HIGH">High Priority</option>
                  <option value="MEDIUM">Medium Priority</option>
                  <option value="LOW">Low Priority</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-neutral-100">
              <Button variant="outline" size="md" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleCreateLead}>
                Save Lead
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
