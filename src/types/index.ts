export type Channel = 'voice' | 'email' | 'text';
export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';
export type PurchaseIntent = 'HIGH' | 'MEDIUM' | 'LOW';
export type Sentiment = 'Positive' | 'Neutral' | 'Hesitant' | 'Urgent';
export type FollowUpStatus = 'overdue' | 'today' | 'upcoming' | 'completed';
export type LeadStatus = 'New' | 'Follow-Up Required' | 'Contacted' | 'Proposal Sent' | 'Closed Won' | 'Nurturing';
export type HandoffStatus = 'Waiting for Review' | 'Assigned' | 'Resolved';
export type EmployeeStatus = 'Available' | 'Busy' | 'Offline';

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  industry: string;
  avatar?: string;
  language: string;
}

export interface CustomerTimelineEvent {
  id: string;
  date: string;
  channel: Channel | 'ai_analysis' | 'follow_up';
  title: string;
  description: string;
  meta?: string;
}

export interface Lead {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  industry: string;
  product: string;
  budget?: string;
  intent: string;
  purchaseIntent: PurchaseIntent;
  priority: Priority;
  sentiment: Sentiment;
  status: LeadStatus;
  nextFollowUpDate: string;
  followUpCategory: FollowUpStatus;
  lastContactDate: string;
  reason: string;
  nextBestAction: string;
  suggestedMessage: string;
  requirements: string[];
  concerns: string[];
  timeline: CustomerTimelineEvent[];
}

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  channel: Channel;
  date: string;
  time: string;
  language: string;
  intent: string;
  purchaseIntent: PurchaseIntent;
  priority: Priority;
  confidence: number; // 0 - 100
  duration?: string;
  snippet: string;
  rawContent?: string;
  requiresHandoff?: boolean;
  handoffReason?: string;
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  product: string;
  budget?: string;
  sentiment: Sentiment;
  summary: string;
  requirements: string[];
  concerns: string[];
  nextBestAction: string;
  suggestedFollowUp: string;
}

export interface VoiceAnalysisPayload {
  audioBlob?: Blob;
  audioDuration?: string;
  selectedLanguage: string; // 'Auto Detect' | 'Tamil' | 'English' | etc.
  fileName?: string;
  simulatedScenario?: 'high_confidence_tamil' | 'low_confidence_tamil' | 'b2b_english' | 'hindi_ev';
}

export interface VoiceAnalysisResult {
  isConfident: boolean;
  confidenceScore: number;
  detectedLanguage: string;
  customerName: string;
  product: string;
  budget: string;
  purchaseIntent: PurchaseIntent;
  priority: Priority;
  sentiment: Sentiment;
  summary: string;
  requirements: string[];
  concerns: string[];
  nextBestAction: string;
  suggestedFollowUp: string;
  unclearReason?: string;
  recommendedEmployee?: Employee;
}

export interface EmailAnalysisResult {
  intent: string;
  purchaseIntent: PurchaseIntent;
  priority: Priority;
  followUpRequired: boolean;
  timeline: string;
  customerName: string;
  product: string;
  budget?: string;
  concerns: string[];
  requirements: string[];
  suggestedReply: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  languages: string[];
  status: EmployeeStatus;
  avatarUrl?: string;
  activeHandoffsCount: number;
}

export interface HumanHandoffItem {
  id: string;
  conversationId: string;
  customerName: string;
  channel: Channel;
  language: string;
  confidenceScore: number;
  confidenceLabel: 'Low' | 'Medium';
  reason: string;
  date: string;
  time: string;
  status: HandoffStatus;
  assignedEmployeeId?: string;
  assignedEmployeeName?: string;
  audioSnippetText?: string;
  unclearNotes: string;
}

export interface FollowUpItem {
  id: string;
  leadId: string;
  customerName: string;
  product: string;
  dueDate: string;
  dueCategory: FollowUpStatus;
  reason: string;
  priority: Priority;
  nextAction: string;
  suggestedMessage: string;
  completed: boolean;
}

export interface CompanySettings {
  companyName: string;
  industry: string;
  companyDescription: string;
  products: string[];
  targetCustomers: string;
  agentName: string;
  supportedLanguages: {
    name: string;
    code: string;
    enabled: boolean;
  }[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'followup_overdue' | 'high_priority_lead' | 'human_handoff' | 'system';
  targetPage: string;
  targetId?: string;
  read: boolean;
}
