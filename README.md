# 🚀 SAAS — Universal AI Sales Assistant

> **Turn every customer conversation into your next best action.**  
> Powered by **Google Gemini 2.5 Flash**, **React 19**, and **FastAPI**.

---

## 🌟 Overview

**SAAS** is an AI-powered sales assistant designed to eliminate lost deals and slow follow-ups. By analyzing voice calls, email threads, and text interactions in real-time, SAAS automatically extracts customer intent, budget expectations, sentiment, and key requirements.

When audio distortion or accent nuances cause low AI confidence, SAAS enforces a **Zero-Guesswork Policy**, automatically routing the conversation to a fluent regional sales representative for human verification.

---

## ✨ Core Features

- 🎙️ **Voice Assistant & Audio Intelligence**
  - Live microphone recording and audio file upload (`.mp3`, `.wav`, `.m4a`, `.webm`).
  - Supports multi-lingual conversations in **Tamil**, **Hindi**, **English**, **Malayalam**, and more.
  - Generates confidence scores, acoustic assessments, and intent breakdowns using Gemini 2.5 Flash.

- ✉️ **Email Intelligence**
  - Native file uploader supporting `.eml`, `.msg`, `.txt`, `.pdf`, `.html`, and `.json`.
  - Automatically parses customer emails, identifies budget & purchasing timelines, and drafts high-conversion follow-up replies.

- 🛡️ **Zero-Guesswork Human Handoffs**
  - Protects customer trust by preventing AI hallucination on noisy or unclear calls.
  - Dynamically assigns low-confidence calls to language-matched specialists (e.g. Tamil or Malayalam regional representatives).

- 📈 **Automated Lead Pipeline & Follow-Ups**
  - Seamlessly creates lead cards with intent indicators (`HIGH`, `MEDIUM`, `LOW`), sentiment analysis, and priority tagging.
  - Includes a personalized message generator tailored for **WhatsApp** or **Email** outreach across **Professional**, **Concise**, and **Urgent** tones.

- 📋 **Omnichannel Conversations Log**
  - Searchable interaction hub indexed by customer name, product, language, intent, and timestamp.
  - Full local persistence (`localStorage`) ensuring data stays saved across page navigation and refreshes.

- 🐍 **FastAPI & Gemini 2.5 Flash Backend**
  - Production-ready Python FastAPI server handling AI inference requests with CORS support and OpenAPI documentation (`/docs`).

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** TailwindCSS v4 + Custom Modern UI Tokens
- **Icons:** Lucide React (`lucide-react`)
- **Animation:** Motion (`motion`) & Tailwind Animations

### **Backend**
- **Server:** FastAPI + Uvicorn (Python 3.13)
- **AI Engine:** Google GenAI SDK (`google-genai` / `gemini-2.5-flash`)
- **Validation & Env:** Pydantic + `python-dotenv`

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React 19 Frontend                    │
│            (Port 3000 | Vite + TypeScript UI)           │
└───────────┬─────────────────────────────────┬───────────┘
            │                                 │
            │ HTTP / JSON API                 │ Fallback / Direct SDK
            ▼                                 ▼
┌───────────────────────┐         ┌───────────────────────┐
│    FastAPI Backend    │         │  Google GenAI Client  │
│ (Port 8000 | Uvicorn) │────────▶│  (Gemini 2.5 Flash)   │
└───────────────────────┘         └───────────────────────┘
```

---

## ⚡ Quick Start & Installation

### **Prerequisites**
- **Node.js** (v18 or higher)
- **Python** (v3.10 or higher)
- **Google Gemini API Key** ([Get your API key on Google AI Studio](https://aistudio.google.com/))

---

### **1. Clone the Repository**
```bash
git clone https://github.com/rmadhiyarasu24/SAAS.git
cd SAAS
```

---

### **2. Configure Environment Variables**
Create a `.env` file in the root directory:
```env
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
VITE_GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
APP_URL="http://localhost:3000"
```

---

### **3. Install & Start the FastAPI Backend**
```bash
# Install Python dependencies
pip install fastapi uvicorn google-genai python-dotenv pydantic

# Start the FastAPI server on Port 8000
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload
```
> 📍 Backend will be live at: **`http://localhost:8000`**  
> 📖 Interactive API Docs available at: **`http://localhost:8000/docs`**

---

### **4. Install & Start the React Frontend**
In a new terminal window:
```bash
# Install Node dependencies
npm install

# Start Vite dev server on Port 3000
npm run dev
```
> 📍 Application will be live at: **`http://localhost:3000`**

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/` | Root status check & Gemini configuration state |
| **GET** | `/api/health` | Health check endpoint |
| **POST** | `/api/analyze/voice` | Analyzes voice calls and outputs confidence scores & recommendations |
| **POST** | `/api/analyze/email` | Parses customer email content and extracts budget, intent & reply draft |
| **POST** | `/api/generate-followup` | Generates personalized follow-up sales messages by tone |

---

## 🤝 Contributing

Contributions, feedback, and feature suggestions are always welcome! Feel free to open an issue or submit a pull request.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for details.
