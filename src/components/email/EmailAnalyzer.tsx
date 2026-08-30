import React, { useState, useRef } from 'react';
import { Mail, Upload, Inbox, Sparkles, FileText, CheckCircle2, RotateCcw, File, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { EmailAnalysisResult } from '../../types';
import { analyzeEmailInput } from '../../services/emailService';

interface EmailAnalyzerProps {
  onAnalyzed: (result: EmailAnalysisResult, originalSubject: string, originalBody: string) => void;
  isAnalyzing: boolean;
}

const sampleEmails = [
  {
    label: 'iPhone 15 & Samsung Trade-in (Retail)',
    subject: 'Interested in buying an iPhone 15',
    body: `Hi,

I am planning to buy an iPhone and I am particularly interested in the iPhone 15.

My budget is around ₹70,000. I currently have an old Samsung phone and would like to know if I can exchange it and get a better price.

Could you please share the current price, available offers, and the exchange value for my old phone?

I am planning to make the purchase this weekend.

Thanks,
Rahul Kumar`,
  },
  {
    label: 'Enterprise SaaS Tier (50 Seats)',
    subject: 'Inquiry regarding Enterprise Plan Expansion',
    body: `Dear SAAS Solutions Team,

We are evaluating upgrading our team of 50 account executives to your Enterprise Annual Tier before the end of Q3. 

Our annual budget is approximately $36,000. Could you please share the discount tiers for annual upfront payment, as well as SOC-2 Type II audit documentation for our security compliance team?

Best regards,
Priya Sharma
Nova Systems`,
  },
  {
    label: 'Commercial EV Fleet Inbound',
    subject: 'Bulk Fleet Commercial EV Inquiry - 10 Units',
    body: `Hello Sales Team,

Zenith Logistics is transitioning 10 delivery vans in our Chennai cluster to electric. We need minimum 200 km real-world payload range and battery warranty terms.

Please send commercial quotation and fast-charging hub map. We intend to finalize vendor in the next 3 weeks.

Regards,
Karthik Narayanan`,
  },
];

export const EmailAnalyzer: React.FC<EmailAnalyzerProps> = ({
  onAnalyzed,
  isAnalyzing: externalIsAnalyzing,
}) => {
  const [tab, setTab] = useState<'paste' | 'upload' | 'inbox'>('paste');
  const [subject, setSubject] = useState(sampleEmails[0].subject);
  const [body, setBody] = useState(sampleEmails[0].body);

  // File Upload State
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{
    name: string;
    size: string;
    subject: string;
    body: string;
  } | null>(null);
  const [isLocalAnalyzing, setIsLocalAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isAnalyzing = externalIsAnalyzing || isLocalAnalyzing;

  const handleSelectSample = (sample: typeof sampleEmails[0]) => {
    setSubject(sample.subject);
    setBody(sample.body);
  };

  const parseEmailText = (fileName: string, text: string) => {
    let extractedSubject = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
    let extractedBody = text;

    // Check for standard email headers (e.g. Subject: ...)
    const subjectMatch = text.match(/^Subject:\s*(.+)$/im);
    if (subjectMatch && subjectMatch[1]) {
      extractedSubject = subjectMatch[1].trim();
      extractedBody = text.replace(/^Subject:\s*.+$\n?/im, "").trim();
    }

    return {
      extractedSubject,
      extractedBody,
    };
  };

  const handleFileRead = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string || '';
      const { extractedSubject, extractedBody } = parseEmailText(file.name, text);
      const formattedSize = file.size < 1024 * 1024 
        ? `${(file.size / 1024).toFixed(1)} KB` 
        : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;

      setUploadedFile({
        name: file.name,
        size: formattedSize,
        subject: extractedSubject,
        body: extractedBody || text || `Content from ${file.name}`,
      });
      setSubject(extractedSubject);
      setBody(extractedBody || text);
    };
    reader.readAsText(file);
  };

  const handleFileUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileRead(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileRead(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleAnalyze = async (overrideSubject?: string, overrideBody?: string) => {
    const targetSubject = overrideSubject ?? subject;
    const targetBody = overrideBody ?? body;

    if (!targetBody.trim()) return;

    setIsLocalAnalyzing(true);
    try {
      const result = await analyzeEmailInput(targetSubject, targetBody);
      onAnalyzed(result, targetSubject, targetBody);
    } finally {
      setIsLocalAnalyzing(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-6">
      {/* Tab Switcher */}
      <div className="flex items-center justify-center p-1 bg-neutral-100/80 rounded-2xl w-fit mx-auto border border-neutral-200/60">
        <button
          onClick={() => setTab('paste')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            tab === 'paste'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Paste Email</span>
        </button>
        <button
          onClick={() => setTab('upload')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            tab === 'upload'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Upload className="w-3.5 h-3.5" />
          <span>Upload Email</span>
        </button>
        <button
          onClick={() => setTab('inbox')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            tab === 'inbox'
              ? 'bg-white text-[#1D1D1F] shadow-2xs'
              : 'text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Inbox className="w-3.5 h-3.5" />
          <span>Connected Inbox</span>
        </button>
      </div>

      {/* Tab 1: Paste Email */}
      {tab === 'paste' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-neutral-400">Load sample:</span>
            {sampleEmails.map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className={`text-[11px] font-medium px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                  subject === sample.subject
                    ? 'bg-black text-white border-black'
                    : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                }`}
              >
                {sample.label}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. iPhone 15 price and exchange"
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-200/90 text-sm text-[#1D1D1F] placeholder-neutral-400 bg-neutral-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
              Customer Email Body
            </label>
            <textarea
              rows={8}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Paste customer inbound email message..."
              className="w-full p-4 rounded-2xl border border-neutral-200/90 text-xs sm:text-sm text-[#1D1D1F] placeholder-neutral-400 bg-neutral-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-black leading-relaxed font-sans transition-all"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => {
                setSubject('');
                setBody('');
              }}
              className="text-xs text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
            >
              Clear input
            </button>
            <Button
              size="lg"
              variant="primary"
              loading={isAnalyzing}
              icon={<Sparkles className="w-4 h-4 text-amber-300" />}
              onClick={() => handleAnalyze()}
              className="px-8 cursor-pointer"
            >
              {isAnalyzing ? 'Analyzing Email...' : 'Analyze Email'}
            </Button>
          </div>
        </div>
      )}

      {/* Tab 2: Upload Email (.eml / .msg / .txt / .pdf / .html / .json) */}
      {tab === 'upload' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <input
            ref={fileInputRef}
            type="file"
            accept=".eml,.msg,.txt,.pdf,.html,.json,.doc,.docx"
            className="hidden"
            onChange={handleFileUploadChange}
          />

          {!uploadedFile ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`py-12 px-6 border-2 border-dashed rounded-2xl text-center space-y-4 transition-all ${
                isDragOver
                  ? 'border-neutral-900 bg-neutral-100/60 scale-[1.01]'
                  : 'border-neutral-200 hover:border-neutral-400 bg-neutral-50/30'
              }`}
            >
              <div className="w-14 h-14 rounded-2xl bg-neutral-100 text-neutral-700 flex items-center justify-center mx-auto shadow-2xs">
                <Upload className="w-7 h-7" />
              </div>
              <div>
                <h4 className="text-base font-semibold text-[#1D1D1F]">Upload Email File</h4>
                <p className="text-xs text-neutral-500 mt-1 max-w-md mx-auto">
                  Drag & drop an .eml, .msg, .txt, .pdf, or .html email file here to parse customer intent automatically.
                </p>
              </div>
              <Button
                size="md"
                variant="primary"
                icon={<Upload className="w-4 h-4" />}
                onClick={() => fileInputRef.current?.click()}
                className="px-6 cursor-pointer"
              >
                Select File from Computer
              </Button>
              <p className="text-[11px] text-neutral-400">
                Supported formats: .eml, .msg, .txt, .pdf, .html, .json
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 shrink-0">
                    <File className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#1D1D1F] truncate">{uploadedFile.name}</p>
                    <p className="text-[11px] text-neutral-500">{uploadedFile.size} · Email Parsed</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setUploadedFile(null)}
                  className="text-xs text-neutral-500 hover:text-neutral-900 font-medium px-2 py-1 rounded-lg hover:bg-neutral-200/50 transition-colors cursor-pointer"
                >
                  Change File
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Extracted Subject
                </label>
                <input
                  type="text"
                  value={uploadedFile.subject}
                  onChange={(e) => setUploadedFile({ ...uploadedFile, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-200/90 text-sm text-[#1D1D1F] bg-white focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Extracted Content Preview
                </label>
                <textarea
                  rows={6}
                  value={uploadedFile.body}
                  onChange={(e) => setUploadedFile({ ...uploadedFile, body: e.target.value })}
                  className="w-full p-4 rounded-2xl border border-neutral-200/90 text-xs sm:text-sm text-[#1D1D1F] bg-white focus:outline-none focus:ring-2 focus:ring-black leading-relaxed font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <Button
                  size="md"
                  variant="outline"
                  icon={<RotateCcw className="w-4 h-4" />}
                  onClick={() => setUploadedFile(null)}
                >
                  Upload Another File
                </Button>
                <Button
                  size="lg"
                  variant="primary"
                  loading={isAnalyzing}
                  icon={<Sparkles className="w-4 h-4 text-amber-300" />}
                  onClick={() => handleAnalyze(uploadedFile.subject, uploadedFile.body)}
                  className="px-8 cursor-pointer"
                >
                  {isAnalyzing ? 'Analyzing Uploaded Email...' : 'Analyze Uploaded Email'}
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Connected Inbox Placeholder */}
      {tab === 'inbox' && (
        <div className="py-12 px-6 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-center space-y-4 animate-in fade-in duration-200">
          <div className="w-12 h-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center mx-auto shadow-2xs">
            <Inbox className="w-6 h-6 text-neutral-700" />
          </div>
          <div>
            <h4 className="text-base font-semibold text-[#1D1D1F]">Connected Inbox</h4>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mt-1">
              Gmail / Outlook integration active in backend mode.
            </p>
          </div>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            SAAS passively syncs incoming customer email threads and presents action recommendations directly inside your inbox.
          </p>
        </div>
      )}
    </div>
  );
};
