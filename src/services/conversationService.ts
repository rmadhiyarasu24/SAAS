import { Conversation, Channel } from '../types';
import { initialConversations } from '../data/mockData';

const STORAGE_KEY = 'saas_conversations_v2';

function loadConversations(): Conversation[] {
  try {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    }
  } catch (e) {
    console.warn('Failed to load conversations from storage:', e);
  }
  return [...initialConversations];
}

function saveConversations(list: Conversation[]) {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn('Failed to save conversations to storage:', e);
  }
}

let conversationsState: Conversation[] = loadConversations();

const delay = (ms: number = 100) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getConversations(channel?: Channel | 'all', query?: string): Promise<Conversation[]> {
  await delay(80);
  return conversationsState.filter((conv) => {
    const matchesChannel = !channel || channel === 'all' || conv.channel === channel;
    const matchesQuery =
      !query ||
      conv.customerName.toLowerCase().includes(query.toLowerCase()) ||
      conv.product.toLowerCase().includes(query.toLowerCase()) ||
      conv.intent.toLowerCase().includes(query.toLowerCase()) ||
      conv.language.toLowerCase().includes(query.toLowerCase()) ||
      conv.snippet.toLowerCase().includes(query.toLowerCase());
    return matchesChannel && matchesQuery;
  });
}

export async function getConversationById(id: string): Promise<Conversation | undefined> {
  await delay(50);
  return conversationsState.find((c) => c.id === id);
}

export async function recordConversation(convData: Partial<Conversation>): Promise<Conversation> {
  await delay(100);
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const dateStr = 'Today';

  const newConv: Conversation = {
    id: `conv-${Date.now()}`,
    customerId: convData.customerId || `cust-${Date.now()}`,
    customerName: convData.customerName || 'Customer',
    customerAvatar: convData.customerAvatar,
    channel: convData.channel || 'voice',
    date: dateStr,
    time: timeStr,
    language: convData.language || 'English',
    intent: convData.intent || 'General Inquiry',
    purchaseIntent: convData.purchaseIntent || 'HIGH',
    priority: convData.priority || 'HIGH',
    confidence: convData.confidence ?? 94,
    duration: convData.duration || '02:30',
    snippet: convData.snippet || 'Voice/email conversation logged and analyzed by SAAS.',
    rawContent: convData.rawContent || '',
    requiresHandoff: convData.requiresHandoff ?? false,
    handoffReason: convData.handoffReason,
    assignedEmployeeId: convData.assignedEmployeeId,
    assignedEmployeeName: convData.assignedEmployeeName,
    product: convData.product || 'General Product Inquiry',
    budget: convData.budget || 'N/A',
    sentiment: convData.sentiment || 'Positive',
    summary: convData.summary || 'Customer engaged via SAAS channel.',
    requirements: convData.requirements || [],
    concerns: convData.concerns || [],
    nextBestAction: convData.nextBestAction || 'Follow up with pricing and availability.',
    suggestedFollowUp: convData.suggestedFollowUp || 'Hi, thank you for connecting with us.',
  };

  conversationsState = [newConv, ...conversationsState];
  saveConversations(conversationsState);
  return newConv;
}
