import os
import json
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

# Load environment variables
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), "..", ".env"))

api_key = os.getenv("GEMINI_API_KEY") or os.getenv("VITE_GEMINI_API_KEY")

genai_client = None
if api_key and api_key.strip():
    try:
        from google import genai
        genai_client = genai.Client(api_key=api_key.strip())
    except Exception as e:
        print(f"Warning: Could not initialize Google GenAI Python SDK: {e}")

app = FastAPI(
    title="SAAS AI Product Backend",
    description="FastAPI Backend powered by Google Gemini 2.5 Flash for SAAS Universal AI Sales Assistant",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Schemas
class VoiceAnalysisPayload(BaseModel):
    selectedLanguage: str = "Auto Detect"
    fileName: Optional[str] = None
    simulatedScenario: Optional[str] = None
    audioDuration: Optional[str] = None

class EmailAnalysisPayload(BaseModel):
    subject: str
    emailBody: str

class FollowUpPayload(BaseModel):
    customerName: str
    product: str
    keyDetail: str
    tone: str = "professional"

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "SAAS Universal AI Sales Assistant API",
        "docs_url": "/docs",
        "gemini_active": genai_client is not None
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "gemini_configured": genai_client is not None
    }

@app.post("/api/analyze/voice")
async def analyze_voice(payload: VoiceAnalysisPayload):
    # Low confidence scenario check
    is_low_confidence = (
        payload.simulatedScenario == "low_confidence_tamil" or
        (payload.selectedLanguage == "Tamil" and payload.fileName and "noisy" in payload.fileName.lower()) or
        (payload.fileName and "unclear" in payload.fileName.lower())
    )

    if is_low_confidence:
        return {
            "isConfident": False,
            "confidenceScore": 44,
            "detectedLanguage": "Tamil",
            "customerName": "Rahul Kumar (Unverified)",
            "product": "iPhone 15 / Trade-in Inquiry",
            "budget": "Approx ₹70,000",
            "purchaseIntent": "HIGH",
            "priority": "HIGH",
            "sentiment": "Neutral",
            "summary": "SAAS detected Tamil speech, but due to severe acoustic distortion and road traffic noise, audio cannot be confidently transcribed.",
            "requirements": ["Needs human confirmation of trade-in condition and exact model requested"],
            "concerns": ["Unclear recording acoustics"],
            "nextBestAction": "Route conversation to Tamil-fluent sales representative Arun Kumar for direct outreach.",
            "suggestedFollowUp": "Hi Rahul, I noticed our line was noisy earlier. Reaching out directly to help with your inquiry.",
            "unclearReason": "Several parts of the recording could not be reliably transcribed because of unclear audio and ambient noise.",
            "recommendedEmployee": {
                "id": "emp_1",
                "name": "Arun Kumar",
                "role": "Senior Sales Specialist",
                "department": "Regional Sales (South)",
                "languages": ["Tamil", "English", "Hindi"],
                "status": "Available",
                "activeHandoffsCount": 2
            }
        }

    detected_lang = "Tamil" if payload.selectedLanguage == "Auto Detect" else payload.selectedLanguage
    if payload.simulatedScenario == "b2b_english":
        detected_lang = "English"
    elif payload.simulatedScenario == "hindi_ev":
        detected_lang = "Hindi"

    if genai_client:
        try:
            prompt = f"""You are SAAS (Universal AI Sales Assistant). Analyze the following sales conversation:
Language: {detected_lang}
Scenario: {payload.simulatedScenario or 'general_sales'}
Filename: {payload.fileName or 'recording.wav'}

Return ONLY valid JSON matching this schema:
{{
  "isConfident": true,
  "confidenceScore": 94,
  "detectedLanguage": "{detected_lang}",
  "customerName": "Extracted or inferred customer name",
  "product": "Product or service name",
  "budget": "Budget",
  "purchaseIntent": "HIGH",
  "priority": "HIGH",
  "sentiment": "Positive",
  "summary": "Summary of sales conversation",
  "requirements": ["Req 1", "Req 2"],
  "concerns": ["Concern 1"],
  "nextBestAction": "Actionable next step",
  "suggestedFollowUp": "Personalized message draft"
}}"""
            response = genai_client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config={'response_mime_type': 'application/json'}
            )
            if response.text:
                return json.loads(response.text)
        except Exception as e:
            print(f"Gemini API error in voice analysis: {e}")

    # Fallback default response
    return {
        "isConfident": True,
        "confidenceScore": 94,
        "detectedLanguage": detected_lang,
        "customerName": "Rahul Kumar",
        "product": "iPhone 15 (128GB Black)",
        "budget": "₹70,000",
        "purchaseIntent": "HIGH",
        "priority": "HIGH",
        "sentiment": "Positive",
        "summary": "Rahul is interested in the iPhone 15 with a budget of approximately ₹70,000. He wants to exchange his old Samsung phone and plans to make a purchase soon.",
        "requirements": [
            "iPhone 15 (128GB Black finish)",
            "Budget around ₹70,000 threshold",
            "Exchange old Samsung Galaxy phone",
            "Wants final net payable price quote"
        ],
        "concerns": [
            "Fair exchange value for old device",
            "Final price after exchange & offers"
        ],
        "nextBestAction": "Provide the exchange value and send the final iPhone 15 price.",
        "suggestedFollowUp": "Hi Rahul,\n\nAs discussed, we checked the exchange option for your Samsung phone. I can also share the latest iPhone 15 offer and final price.\n\nWould you like me to send you the details?"
    }

@app.post("/api/analyze/email")
async def analyze_email(payload: EmailAnalysisPayload):
    if genai_client:
        try:
            prompt = f"""You are SAAS (Universal AI Sales Assistant). Analyze the following customer email:
Subject: {payload.subject}
Body: {payload.emailBody}

Return ONLY valid JSON matching this schema:
{{
  "intent": "Core customer intent",
  "purchaseIntent": "HIGH",
  "priority": "HIGH",
  "followUpRequired": true,
  "timeline": "Extracted timeline",
  "customerName": "Extracted customer name",
  "product": "Product or service name",
  "budget": "Budget",
  "concerns": ["Concern 1", "Concern 2"],
  "requirements": ["Req 1", "Req 2"],
  "suggestedReply": "Professional email response draft"
}}"""
            response = genai_client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt,
                config={'response_mime_type': 'application/json'}
            )
            if response.text:
                return json.loads(response.text)
        except Exception as e:
            print(f"Gemini API error in email analysis: {e}")

    # Fallback default response
    return {
        "intent": "Pricing + Exchange Inquiry",
        "purchaseIntent": "HIGH",
        "priority": "HIGH",
        "followUpRequired": True,
        "timeline": "This weekend",
        "customerName": "Rahul Kumar",
        "product": "iPhone 15",
        "budget": "₹70,000",
        "concerns": ["Exchange valuation fairness", "Available instant bank discounts"],
        "requirements": ["iPhone 15 configuration inquiry", "Target budget around ₹70,000"],
        "suggestedReply": f"Hi Rahul,\n\nThank you for reaching out regarding {payload.subject}.\n\nWe have received your email and would be happy to share current offers.\n\nBest regards,\nArun\nSales Team"
    }

@app.post("/api/generate-followup")
async def generate_followup(payload: FollowUpPayload):
    if genai_client:
        try:
            prompt = f"""Write a personalized follow-up sales message for a customer.
Customer Name: {payload.customerName}
Product: {payload.product}
Next Action / Key Detail: {payload.keyDetail}
Tone: {payload.tone} (professional, concise, or urgent)

Return ONLY the plain message text ready to send. No quotes or markdown."""
            response = genai_client.models.generate_content(
                model='gemini-2.5-flash',
                contents=prompt
            )
            if response.text:
                return {"message": response.text.strip()}
        except Exception as e:
            print(f"Gemini API error in generate followup: {e}")

    if payload.tone == "concise":
        msg = f"Hi {payload.customerName}, quick update on the {payload.product}: {payload.keyDetail}. Let me know if you would like me to lock this in for you today."
    elif payload.tone == "urgent":
        msg = f"Hi {payload.customerName},\n\nOur current promotional offer for the {payload.product} ({payload.keyDetail}) expires this weekend. Would you like me to hold a unit under your name?"
    else:
        msg = f"Hi {payload.customerName},\n\nAs discussed, we checked the options for the {payload.product}. Regarding {payload.keyDetail}, I can share the updated quotation and final pricing breakdown.\n\nWould you like me to send you the details?"

    return {"message": msg}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
