import React from 'react';
import { Button } from '../components/common/Button';
import {
  Mic,
  Mail,
  Sparkles,
  Clock,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Users,
  MessageSquare,
  Globe,
  Radio,
} from 'lucide-react';

interface LandingProps {
  onStartApp: () => void;
  onNavigateToFeature?: (tab: 'voice' | 'email' | 'leads' | 'handoffs') => void;
}

export const Landing: React.FC<LandingProps> = ({ onStartApp, onNavigateToFeature }) => {
  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#1D1D1F] selection:bg-neutral-900 selection:text-white font-sans antialiased">
      {/* Top Floating Navigation */}
      <header className="sticky top-0 z-40 bg-[#FBFBFD]/80 backdrop-blur-md border-b border-neutral-200/60 transition-all">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#1D1D1F] text-white flex items-center justify-center font-bold text-sm tracking-tight shadow-xs">
              S
            </div>
            <span className="font-bold text-lg tracking-tight text-[#1D1D1F]">SAAS</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const elem = document.getElementById('how-it-works');
                elem?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="hidden sm:inline-block text-xs font-medium text-neutral-600 hover:text-black px-3 py-1.5 transition-colors"
            >
              How It Works
            </button>
            <Button
              size="sm"
              variant="primary"
              onClick={onStartApp}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Start Using SAAS
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 pb-20 sm:pt-28 sm:pb-28 px-6 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100/90 border border-neutral-200 text-xs font-semibold text-neutral-700 mb-8 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Universal AI Sales Assistant</span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#1D1D1F] leading-[1.08] max-w-3xl mx-auto">
          Meet SAAS.
          <br />
          <span className="text-neutral-500 font-medium">Your AI Sales Assistant.</span>
        </h1>

        <p className="text-lg sm:text-2xl text-neutral-600 font-normal max-w-2xl mx-auto mt-6 leading-relaxed">
          Turn every customer conversation into your next best action.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mt-10">
          <Button
            size="lg"
            variant="primary"
            onClick={onStartApp}
            className="w-full sm:w-auto px-8 py-3.5 text-base shadow-sm"
          >
            Start Using SAAS
          </Button>

          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const elem = document.getElementById('how-it-works');
              elem?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full sm:w-auto px-8 py-3.5 text-base"
          >
            See How It Works
          </Button>
        </div>

        {/* Hero Interactive Preview Card */}
        <div className="mt-16 sm:mt-20 p-4 sm:p-6 rounded-3xl bg-white border border-neutral-200/80 shadow-xl max-w-3xl mx-auto text-left">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
              <span className="text-xs font-semibold text-[#1D1D1F]">
                Live Intelligence Stream
              </span>
            </div>
            <span className="text-[11px] font-medium text-neutral-400">
              Tamil Voice & Email Ingestion
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
              <span className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                Customer & Product
              </span>
              <p className="text-xs font-bold text-[#1D1D1F]">Rahul Kumar</p>
              <p className="text-xs text-neutral-500">iPhone 15 · ₹70,000</p>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-50 border border-neutral-200/60">
              <span className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                Intent & Priority
              </span>
              <p className="text-xs font-bold text-emerald-700">HIGH Purchase Intent</p>
              <p className="text-xs text-rose-600 font-semibold">Priority: HIGH</p>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-900 text-white flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase text-neutral-400 block mb-1">
                  Next Best Action
                </span>
                <p className="text-xs text-neutral-200 leading-snug">
                  Provide trade-in quote & reserve unit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Sections in Minimalist Style */}
      <section id="how-it-works" className="py-20 px-6 max-w-5xl mx-auto space-y-16 sm:space-y-24">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
            Designed for the modern salesperson.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 mt-2">
            SAAS augments sales representatives by synthesizing voice, email, and text into crisp actions.
          </p>
        </div>

        {/* Feature 1: Voice */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center p-8 sm:p-12 rounded-3xl bg-white border border-neutral-200/80 shadow-2xs">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center text-[#1D1D1F]">
              <Mic className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Voice Assistant
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
              Understand conversations naturally.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Whether a prospect calls in Tamil, Hindi, Malayalam, Telugu, Kannada, or English, SAAS transcribes nuances, isolates requirements, and detects buying intent in seconds.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onStartApp}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Try Voice Assistant
            </Button>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-neutral-700">Audio Ingestion</span>
              <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                94% Confidence
              </span>
            </div>
            <div className="p-3 bg-white rounded-xl border border-neutral-200 text-xs text-neutral-700 italic">
              "Customer interested in iPhone 15 trade-in with old Samsung Galaxy phone. Budget ₹70,000."
            </div>
            <div className="text-[11px] text-neutral-500 font-medium">
              ✓ Language auto-detected: Tamil
            </div>
          </div>
        </div>

        {/* Feature 2: Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center p-8 sm:p-12 rounded-3xl bg-white border border-neutral-200/80 shadow-2xs">
          <div className="order-2 md:order-1 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
            <div className="text-xs font-bold text-neutral-800">Parsed Email Inbound</div>
            <div className="p-3 bg-white rounded-xl border border-neutral-200 text-xs space-y-1">
              <p className="font-semibold text-[#1D1D1F]">Intent: Pricing + Security</p>
              <p className="text-neutral-500">Timeline: Before weekend decision</p>
              <p className="text-neutral-500">Requirements: 50 Enterprise seats & SOC-2</p>
            </div>
            <div className="text-[11px] text-emerald-700 font-semibold">
              ✓ Instant tailored draft generated
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center text-[#1D1D1F]">
              <Mail className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Email Intelligence
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
              Turn customer emails into actions.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Paste or sync lengthy customer emails. SAAS categorizes timeline, budget limits, core hesitations, and pre-crafts high-conversion replies ready for approval.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onStartApp}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Explore Email Tools
            </Button>
          </div>
        </div>

        {/* Feature 3: Intelligence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center p-8 sm:p-12 rounded-3xl bg-white border border-neutral-200/80 shadow-2xs">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center text-[#1D1D1F]">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Intelligence
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
              Know what your customer really needs.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Cut through fluff. SAAS separates explicit product requirements from implicit hesitation factors like warranty fear or pricing comparison.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onStartApp}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              View Lead Pipeline
            </Button>
          </div>

          <div className="p-6 rounded-2xl bg-[#1D1D1F] text-white space-y-3">
            <span className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider">
              Extracted Concerns vs Requirements
            </span>
            <div className="p-3 bg-neutral-800 rounded-xl text-xs space-y-1.5">
              <div className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>iPhone 15 128GB Black</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Concern: Exchange valuation for old phone</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 4: Follow-Ups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center p-8 sm:p-12 rounded-3xl bg-white border border-neutral-200/80 shadow-2xs">
          <div className="order-2 md:order-1 p-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">
                Overdue Follow-Up
              </span>
              <span className="text-neutral-400">Today</span>
            </div>
            <p className="text-xs font-bold text-[#1D1D1F]">
              Rahul Kumar · Send revised trade-in valuation
            </p>
            <div className="p-3 bg-white rounded-xl border border-neutral-200 text-xs text-neutral-600">
              "Hi Rahul, As discussed, we checked the exchange valuation for your Samsung phone..."
            </div>
          </div>

          <div className="order-1 md:order-2 space-y-4">
            <div className="w-10 h-10 rounded-2xl bg-neutral-100 flex items-center justify-center text-[#1D1D1F]">
              <Clock className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Follow-Ups
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
              Never miss an important opportunity.
            </h3>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Prioritize leads by closing probability and urgency rather than chronological entry. Overdue deals get instant next-best-action triggers.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={onStartApp}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Open Follow-Ups
            </Button>
          </div>
        </div>

        {/* Feature 5: Human Handoff (Critical Product Principle) */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#F5F5F7] border border-neutral-200/80 space-y-6 text-center max-w-3xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Core Philosophy
          </span>

          <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
            When AI isn't confident,
            <br />
            the right person takes over.
          </h3>

          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl mx-auto">
            SAAS will never guess or hallucinate critical customer terms when audio acoustics or dialects are noisy. It automatically identifies the language and routes to an available regional specialist.
          </p>

          <div className="p-4 rounded-2xl bg-white border border-neutral-200/80 text-left max-w-md mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
                alt="Arun Kumar"
                className="w-10 h-10 rounded-full object-cover ring-1 ring-black/10"
              />
              <div>
                <p className="text-xs font-bold text-[#1D1D1F]">Arun Kumar</p>
                <p className="text-[11px] text-neutral-500">Tamil · English · Sales</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              ● Assigned
            </span>
          </div>

          <Button size="lg" variant="primary" onClick={onStartApp}>
            Experience Human Handoff Workflow
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200/80 py-12 px-6 bg-white text-center text-xs text-neutral-400">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#1D1D1F]">SAAS</span>
            <span>— Your AI Sales Assistant.</span>
          </div>
          <p>Built with Apple design principles · Minimal, Elegant, Human-in-the-loop.</p>
        </div>
      </footer>
    </div>
  );
};
