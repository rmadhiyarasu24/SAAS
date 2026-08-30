import { GoogleGenAI } from '@google/genai';
import { VoiceAnalysisPayload, VoiceAnalysisResult, EmailAnalysisResult, Priority, PurchaseIntent, Sentiment } from '../types';
import { initialEmployees } from '../data/mockData';

const FASTAPI_BASE_URL = 'http://localhost:8000';

const getApiKey = () => {
  if (typeof import.meta !== 'undefined' && (import.meta as any).env) {
    return (import.meta as any).env.VITE_GEMINI_API_KEY || (import.meta as any).env.GEMINI_API_KEY || '';
  }
  if (typeof process !== 'undefined' && process.env) {
    return process.env.VITE_GEMINI_API_KEY || process.env.GEMINI_API_KEY || '';
  }
  return '';
};

const apiKey = getApiKey();
const ai = apiKey && apiKey.trim() !== '' ? new GoogleGenAI({ apiKey: apiKey.trim() }) : null;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Voice Intelligence Service connected to FastAPI backend.
 */
export async function analyzeVoice(payload: VoiceAnalysisPayload): Promise<VoiceAnalysisResult> {
  // 1. Try FastAPI Backend endpoint
  try {
    const res = await fetch(`${FASTAPI_BASE_URL}/api/analyze/voice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        selectedLanguage: payload.selectedLanguage,
        fileName: payload.fileName,
        simulatedScenario: payload.simulatedScenario,
        audioDuration: payload.audioDuration,
      }),
    });
    if (res.ok) {
      const data = await res.json();
      return data as VoiceAnalysisResult;
    }
  } catch (backendError) {
    console.warn('FastAPI backend unreachable, using browser client fallback:', backendError);
  }

  // Low confidence scenario fallback
  const isLowConfidenceScenario =
    payload.simulatedScenario === 'low_confidence_tamil' ||
    (payload.selectedLanguage === 'Tamil' && payload.fileName?.toLowerCase().includes('noisy')) ||
    payload.fileName?.toLowerCase().includes('low') ||
    payload.fileName?.toLowerCase().includes('unclear');

  if (isLowConfidenceScenario) {
    const recommended = initialEmployees.find(
      (e) => e.languages.includes('Tamil') && e.status === 'Available'
    ) || initialEmployees[0];

    return {
      isConfident: false,
      confidenceScore: 44,
      detectedLanguage: 'Tamil',
      customerName: 'Rahul Kumar (Unverified)',
      product: 'iPhone 15 / Trade-in Inquiry',
      budget: 'Approx ₹70,000',
      purchaseIntent: 'HIGH',
      priority: 'HIGH',
      sentiment: 'Neutral',
      summary:
        'SAAS detected Tamil speech, but due to severe acoustic distortion and road traffic noise, audio cannot be confidently transcribed.',
      requirements: ['Needs human confirmation of trade-in condition and exact model requested'],
      concerns: ['Unclear recording acoustics'],
      nextBestAction: 'Route conversation to Tamil-fluent sales representative Arun Kumar for direct outreach.',
      suggestedFollowUp: 'Hi Rahul, I noticed our line was noisy earlier. Reaching out directly to help with your inquiry.',
      unclearReason: 'Several parts of the recording could not be reliably transcribed because of unclear audio and ambient noise.',
      recommendedEmployee: recommended,
    };
  }

  // 2. Direct Browser Gemini Client Fallback
  if (ai) {
    try {
      let detectedLang = payload.selectedLanguage === 'Auto Detect' ? 'Tamil' : payload.selectedLanguage;
      if (payload.simulatedScenario === 'b2b_english') detectedLang = 'English';
      if (payload.simulatedScenario === 'hindi_ev') detectedLang = 'Hindi';

      const prompt = `You are SAAS (Universal AI Sales Assistant). Analyze the following sales conversation context:
Language requested/detected: ${detectedLang}
Scenario: ${payload.simulatedScenario || 'sales_inquiry'}
File name: ${payload.fileName || 'voice_recording.wav'}

Respond ONLY with valid JSON matching this structure:
{
  "isConfident": true,
  "confidenceScore": 94,
  "detectedLanguage": "${detectedLang}",
  "customerName": "Customer Name",
  "product": "Product Name",
  "budget": "Budget estimation",
  "purchaseIntent": "HIGH",
  "priority": "HIGH",
  "sentiment": "Positive",
  "summary": "Clear summary of customer needs and intentions",
  "requirements": ["Requirement 1", "Requirement 2"],
  "concerns": ["Concern 1", "Concern 2"],
  "nextBestAction": "Recommended next action for sales rep",
  "suggestedFollowUp": "Personalized follow-up message to customer"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return {
          isConfident: parsed.isConfident ?? true,
          confidenceScore: parsed.confidenceScore ?? 92,
          detectedLanguage: parsed.detectedLanguage || detectedLang,
          customerName: parsed.customerName || 'Rahul Kumar',
          product: parsed.product || 'iPhone 15 (128GB Black)',
          budget: parsed.budget || '₹70,000',
          purchaseIntent: (parsed.purchaseIntent || 'HIGH') as PurchaseIntent,
          priority: (parsed.priority || 'HIGH') as Priority,
          sentiment: (parsed.sentiment || 'Positive') as Sentiment,
          summary: parsed.summary || 'Customer inquiry parsed successfully.',
          requirements: Array.isArray(parsed.requirements) ? parsed.requirements : ['Product configuration quote'],
          concerns: Array.isArray(parsed.concerns) ? parsed.concerns : ['Price quotation'],
          nextBestAction: parsed.nextBestAction || 'Send proposal and check trade-in details.',
          suggestedFollowUp: parsed.suggestedFollowUp || 'Hi, thank you for reaching out regarding your purchase inquiry.',
        };
      }
    } catch (error) {
      console.warn('Gemini client call failed, falling back:', error);
    }
  }

  // 3. Fallback engine
  await delay(600);
  let detectedLang = payload.selectedLanguage === 'Auto Detect' ? 'Tamil' : payload.selectedLanguage;
  if (payload.simulatedScenario === 'b2b_english') detectedLang = 'English';
  if (payload.simulatedScenario === 'hindi_ev') detectedLang = 'Hindi';

  return {
    isConfident: true,
    confidenceScore: 94,
    detectedLanguage: detectedLang,
    customerName: 'Rahul Kumar',
    product: 'iPhone 15 (128GB Black)',
    budget: '₹70,000',
    purchaseIntent: 'HIGH' as PurchaseIntent,
    priority: 'HIGH' as Priority,
    sentiment: 'Positive' as Sentiment,
    summary:
      'Rahul is interested in the iPhone 15 with a budget of approximately ₹70,000. He wants to exchange his old Samsung phone and plans to make a purchase soon.',
    requirements: [
      'iPhone 15 (128GB Black finish)',
      'Budget around ₹70,000 threshold',
      'Exchange old Samsung Galaxy phone',
      'Wants final net payable price quote',
    ],
    concerns: ['Fair exchange value for old device', 'Final price after exchange & offers'],
    nextBestAction: 'Provide the exchange value and send the final iPhone 15 price.',
    suggestedFollowUp:
      'Hi Rahul,\n\nAs discussed, we checked the exchange option for your Samsung phone. I can also share the latest iPhone 15 offer and final price.\n\nWould you like me to send you the details?',
  };
}

export const analyzeVoiceRecording = analyzeVoice;

/**
 * Email Intelligence Service connected to FastAPI backend.
 */
export async function analyzeEmail(subject: string, emailBody: string): Promise<EmailAnalysisResult> {
  // 1. Try FastAPI Backend
  try {
    const res = await fetch(`${FASTAPI_BASE_URL}/api/analyze/email`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, emailBody }),
    });
    if (res.ok) {
      const data = await res.json();
      return data as EmailAnalysisResult;
    }
  } catch (backendError) {
    console.warn('FastAPI backend unreachable for email analysis:', backendError);
  }

  // 2. Browser Gemini Fallback
  if (ai) {
    try {
      const prompt = `You are SAAS (Universal AI Sales Assistant). Analyze the following customer email:
Subject: ${subject}
Email Body: ${emailBody}

Return ONLY JSON:
{
  "intent": "Core customer intent",
  "purchaseIntent": "HIGH",
  "priority": "HIGH",
  "followUpRequired": true,
  "timeline": "Timeline",
  "customerName": "Customer Name",
  "product": "Product",
  "budget": "Budget",
  "concerns": ["Concern 1"],
  "requirements": ["Req 1"],
  "suggestedReply": "Suggested reply text"
}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        },
      });

      if (response.text) {
        const parsed = JSON.parse(response.text);
        return {
          intent: parsed.intent || 'Product Inquiry',
          purchaseIntent: (parsed.purchaseIntent || 'HIGH') as PurchaseIntent,
          priority: (parsed.priority || 'HIGH') as Priority,
          followUpRequired: parsed.followUpRequired ?? true,
          timeline: parsed.timeline || 'Immediate',
          customerName: parsed.customerName || 'Rahul Kumar',
          product: parsed.product || 'iPhone 15',
          budget: parsed.budget || '₹70,000',
          concerns: Array.isArray(parsed.concerns) ? parsed.concerns : ['Price verification'],
          requirements: Array.isArray(parsed.requirements) ? parsed.requirements : ['Formal quotation'],
          suggestedReply: parsed.suggestedReply || `Hi ${parsed.customerName || 'Customer'},\n\nThank you for reaching out. We would be glad to help you.\n\nBest regards,\nSales Team`,
        };
      }
    } catch (error) {
      console.warn('Browser Gemini client email analysis failed:', error);
    }
  }

  // 3. Fallback logic
  await delay(600);
  let customerName = 'Rahul Kumar';
  const nameMatch = emailBody.match(/(?:Thanks|Regards|Best|Sincerely|Cheers),?\s*\n+([A-Za-z\s]+)/i);
  if (nameMatch && nameMatch[1]) {
    customerName = nameMatch[1].trim();
  }

  return {
    intent: 'Pricing + Exchange',
    purchaseIntent: 'HIGH',
    priority: 'HIGH',
    followUpRequired: true,
    timeline: 'This weekend',
    customerName,
    product: 'iPhone 15',
    budget: '₹70,000',
    concerns: ['Exchange valuation fairness', 'Available instant bank discounts'],
    requirements: ['iPhone 15 configuration inquiry', 'Needs formal quote'],
    suggestedReply: `Hi ${customerName.split(' ')[0]},\n\nThank you for your interest in the iPhone 15.\n\nWe can check the exchange value for your existing device/setup and provide you with the final price after all active promotional offers.\n\nBest regards,\nArun\nSales Team`,
  };
}

export const analyzeEmailInput = analyzeEmail;

/**
 * Follow-up generator service connected to FastAPI backend.
 */
export async function generateFollowUpMessage(
  customerName: string,
  product: string,
  keyDetail: string,
  tone: 'professional' | 'concise' | 'urgent' = 'professional'
): Promise<string> {
  // 1. Try FastAPI Backend
  try {
    const res = await fetch(`${FASTAPI_BASE_URL}/api/generate-followup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, product, keyDetail, tone }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.message;
    }
  } catch (backendError) {
    console.warn('FastAPI backend unreachable for followup generator:', backendError);
  }

  // 2. Browser Gemini Fallback
  if (ai) {
    try {
      const prompt = `Write a personalized follow-up sales message for a customer.
Customer Name: ${customerName}
Product: ${product}
Key Detail / Next Action: ${keyDetail}
Requested Tone: ${tone}

Write ONLY the ready-to-send message body without markdown headers or quotes.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      if (response.text) {
        return response.text.trim();
      }
    } catch (error) {
      console.warn('Gemini client generateFollowUpMessage failed:', error);
    }
  }

  // 3. Fallback logic
  await delay(400);
  if (tone === 'concise') {
    return `Hi ${customerName}, quick update on the ${product}: ${keyDetail}. Let me know if you would like me to lock this in for you today.`;
  }
  if (tone === 'urgent') {
    return `Hi ${customerName},\n\nOur current promotional offer for the ${product} (${keyDetail}) expires this weekend. Would you like me to hold a unit under your name?`;
  }
  return `Hi ${customerName},\n\nAs discussed, we checked the options for the ${product}. Regarding ${keyDetail}, I can share the updated quotation and final pricing breakdown.\n\nWould you like me to send you the details?`;
}
