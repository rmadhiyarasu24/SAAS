import { Lead, Priority, LeadStatus, FollowUpItem } from '../types';
import { initialLeads, initialFollowUps } from '../data/mockData';

const LEADS_STORAGE_KEY = 'saas_leads_v2';
const FOLLOWUPS_STORAGE_KEY = 'saas_followups_v2';

function loadLeads(): Lead[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(LEADS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load leads from storage:', e);
  }
  return [...initialLeads];
}

function saveLeads(list: Lead[]) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn('Failed to save leads to storage:', e);
  }
}

function loadFollowUps(): FollowUpItem[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(FOLLOWUPS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load follow-ups from storage:', e);
  }
  return [...initialFollowUps];
}

function saveFollowUps(list: FollowUpItem[]) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(FOLLOWUPS_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn('Failed to save follow-ups to storage:', e);
  }
}

let leadsState: Lead[] = loadLeads();
let followUpsState: FollowUpItem[] = loadFollowUps();

const delay = (ms: number = 100) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getLeads(priority?: Priority | 'ALL', query?: string): Promise<Lead[]> {
  await delay(80);
  return leadsState.filter((lead) => {
    const matchesPriority = !priority || priority === 'ALL' || lead.priority === priority;
    const matchesQuery =
      !query ||
      lead.customerName.toLowerCase().includes(query.toLowerCase()) ||
      lead.product.toLowerCase().includes(query.toLowerCase()) ||
      lead.intent.toLowerCase().includes(query.toLowerCase()) ||
      lead.industry.toLowerCase().includes(query.toLowerCase());
    return matchesPriority && matchesQuery;
  });
}

export async function getLeadById(id: string): Promise<Lead | undefined> {
  await delay(50);
  return leadsState.find((l) => l.id === id);
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<Lead> {
  await delay(100);
  const index = leadsState.findIndex((l) => l.id === id);
  if (index === -1) throw new Error('Lead not found');
  leadsState[index] = { ...leadsState[index], status };
  saveLeads(leadsState);
  return leadsState[index];
}

export async function addLead(leadData: Partial<Lead>): Promise<Lead> {
  await delay(100);
  const newLead: Lead = {
    id: `lead-${Date.now()}`,
    customerId: leadData.customerId || `cust-${Date.now()}`,
    customerName: leadData.customerName || 'New Prospect',
    customerPhone: leadData.customerPhone || '+91 98000 00000',
    customerEmail: leadData.customerEmail || 'prospect@example.com',
    industry: leadData.industry || 'General Industry',
    product: leadData.product || 'Product Inquiry',
    budget: leadData.budget || 'Custom Budget',
    intent: leadData.intent || 'Purchase Intent',
    purchaseIntent: leadData.purchaseIntent || 'HIGH',
    priority: leadData.priority || 'HIGH',
    sentiment: leadData.sentiment || 'Positive',
    status: leadData.status || 'New',
    nextFollowUpDate: 'Today',
    followUpCategory: 'today',
    lastContactDate: 'Just now',
    reason: leadData.reason || 'New inbound voice/email interaction recorded by SAAS',
    nextBestAction: leadData.nextBestAction || 'Initiate introductory outreach with personalized pricing.',
    suggestedMessage:
      leadData.suggestedMessage || `Hi ${leadData.customerName || 'there'}, thanks for reaching out. How can I help?`,
    requirements: leadData.requirements || ['Product inquiry review'],
    concerns: leadData.concerns || ['Pricing details'],
    timeline: [
      {
        id: `tl-${Date.now()}`,
        date: 'Just now',
        channel: 'ai_analysis',
        title: 'Lead Created & Analyzed',
        description: 'Captured by SAAS voice/email intelligence.',
      },
    ],
  };

  leadsState = [newLead, ...leadsState];
  saveLeads(leadsState);

  // Also create a follow up item
  const newFollowUp: FollowUpItem = {
    id: `fu-${Date.now()}`,
    leadId: newLead.id,
    customerName: newLead.customerName,
    product: newLead.product,
    dueDate: 'Today',
    dueCategory: 'today',
    reason: newLead.nextBestAction,
    priority: newLead.priority,
    nextAction: newLead.nextBestAction,
    suggestedMessage: newLead.suggestedMessage,
    completed: false,
  };
  followUpsState = [newFollowUp, ...followUpsState];
  saveFollowUps(followUpsState);

  return newLead;
}

export async function getFollowUps(): Promise<FollowUpItem[]> {
  await delay(80);
  return [...followUpsState];
}

export async function toggleFollowUpComplete(id: string): Promise<FollowUpItem> {
  await delay(80);
  const idx = followUpsState.findIndex((f) => f.id === id);
  if (idx === -1) throw new Error('Follow-up item not found');
  followUpsState[idx] = {
    ...followUpsState[idx],
    completed: !followUpsState[idx].completed,
    dueCategory: !followUpsState[idx].completed ? 'completed' : 'today',
  };
  saveFollowUps(followUpsState);
  return followUpsState[idx];
}
