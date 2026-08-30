import { EmailAnalysisResult } from '../types';
import { analyzeEmail } from './aiService';

export async function analyzeEmailInput(subject: string, body: string): Promise<EmailAnalysisResult> {
  return await analyzeEmail(subject, body);
}

export async function generateEmailReply(analysis: EmailAnalysisResult): Promise<string> {
  return analysis.suggestedReply;
}
