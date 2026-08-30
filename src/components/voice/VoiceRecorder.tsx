import React, { useState, useEffect, useRef } from 'react';
import { Mic, Square, Upload, Play, CheckCircle2, RotateCcw, Sparkles, Volume2, Radio } from 'lucide-react';
import { Button } from '../common/Button';
import { LanguageSelector } from './LanguageSelector';
import { AudioVisualizer } from '../common/AudioVisualizer';
import { VoiceAnalysisPayload } from '../../types';

interface VoiceRecorderProps {
  onAnalyze: (payload: VoiceAnalysisPayload) => void;
  isAnalyzing: boolean;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
}

type RecorderState = 'idle' | 'recording' | 'recorded';

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({
  onAnalyze,
  isAnalyzing,
  selectedLanguage,
  onLanguageChange,
}) => {
  const [recorderState, setRecorderState] = useState<RecorderState>('idle');
  const [seconds, setSeconds] = useState(0);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [activeScenario, setActiveScenario] = useState<'high_confidence_tamil' | 'low_confidence_tamil' | 'b2b_english' | 'hindi_ev'>('high_confidence_tamil');

  const timerRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (recorderState === 'recording') {
      setSeconds(0);
      timerRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [recorderState]);

  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartRecording = async () => {
    setUploadedFileName(null);
    setAudioUrl(null);
    audioChunksRef.current = [];

    // Try browser audio recording if available
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          setAudioUrl(URL.createObjectURL(audioBlob));
          stream.getTracks().forEach((track) => track.stop());
        };

        mediaRecorder.start();
      }
    } catch (err) {
      console.warn('Microphone access unavailable or denied, continuing in simulated recording mode:', err);
    }

    setRecorderState('recording');
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
    }
    setRecorderState('recorded');
    if (seconds === 0) setSeconds(154); // Default to realistic 02:34 if stopped quickly
  };

  const handleReset = () => {
    setRecorderState('idle');
    setSeconds(0);
    setUploadedFileName(null);
    setAudioUrl(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    setAudioUrl(URL.createObjectURL(file));
    setSeconds(145); // 02:25 duration simulation
    setRecorderState('recorded');
  };

  const handlePresetSelect = (scenario: 'high_confidence_tamil' | 'low_confidence_tamil' | 'b2b_english' | 'hindi_ev') => {
    setActiveScenario(scenario);
    if (scenario === 'high_confidence_tamil') {
      onLanguageChange('Tamil');
      setUploadedFileName('tamil_iphone15_inquiry.mp3');
      setSeconds(154);
    } else if (scenario === 'low_confidence_tamil') {
      onLanguageChange('Tamil');
      setUploadedFileName('tamil_traffic_noisy_call.wav');
      setSeconds(75);
    } else if (scenario === 'b2b_english') {
      onLanguageChange('English');
      setUploadedFileName('enterprise_saas_demo_call.m4a');
      setSeconds(192);
    } else if (scenario === 'hindi_ev') {
      onLanguageChange('Hindi');
      setUploadedFileName('ev_commercial_fleet_hindi.wav');
      setSeconds(110);
    }
    setRecorderState('recorded');
  };

  const triggerAnalyze = () => {
    onAnalyze({
      audioDuration: formatTime(seconds || 154),
      selectedLanguage,
      fileName: uploadedFileName || 'live_recording.webm',
      simulatedScenario: activeScenario,
    });
  };

  return (
    <div className="bg-white rounded-3xl border border-neutral-200/80 p-6 sm:p-10 shadow-sm max-w-2xl mx-auto text-center">
      {/* Language Selector in Top Right or Top Centered */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-neutral-100">
        <div className="text-left">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Channel
          </span>
          <p className="text-xs font-medium text-[#1D1D1F] flex items-center gap-1.5 mt-0.5">
            <Radio className="w-3.5 h-3.5 text-rose-500" />
            Live Voice & Audio Ingestion
          </p>
        </div>

        <LanguageSelector
          value={selectedLanguage}
          onChange={onLanguageChange}
        />
      </div>

      {/* Main Recording Interface depending on state */}
      {recorderState === 'idle' && (
        <div className="py-8 space-y-6">
          <div className="relative mx-auto w-24 h-24 rounded-full bg-neutral-50 border border-neutral-200/80 flex items-center justify-center shadow-xs transition-transform hover:scale-105">
            <Mic className="w-10 h-10 text-neutral-700" />
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1D1D1F] tracking-tight">
              Ready to listen
            </h3>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto mt-1.5">
              Record a live conversation or upload an existing recording. SAAS will extract intent, budget, and follow-up actions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              size="lg"
              variant="primary"
              icon={<Mic className="w-4 h-4 text-rose-400" />}
              onClick={handleStartRecording}
              className="w-full sm:w-auto px-8"
            >
              Start Recording
            </Button>

            <Button
              size="lg"
              variant="outline"
              icon={<Upload className="w-4 h-4 text-neutral-500" />}
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto"
            >
              Upload Audio
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,.m4a,.webm,audio/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </div>

          {/* Quick Demo Pre-sets */}
          <div className="pt-8 border-t border-neutral-100 text-left">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block mb-2 text-center">
              Quick Test Scenarios (Click to Load)
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handlePresetSelect('high_confidence_tamil')}
                className="p-2.5 rounded-xl border border-neutral-200/80 hover:border-neutral-400 bg-neutral-50/70 hover:bg-white text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1D1D1F]">
                    Tamil: iPhone 15 Purchase
                  </span>
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">
                    High Confidence
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 mt-0.5 truncate">
                  Trade-in inquiry with ₹70k budget
                </p>
              </button>

              <button
                type="button"
                onClick={() => handlePresetSelect('low_confidence_tamil')}
                className="p-2.5 rounded-xl border border-amber-200/80 hover:border-amber-400 bg-amber-50/40 hover:bg-white text-left transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1D1D1F]">
                    Tamil: Unclear Audio (Traffic)
                  </span>
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                    ⚠ Low Conf. Handoff
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500 mt-0.5 truncate">
                  Acoustic distortion triggers human rep routing
                </p>
              </button>
            </div>
          </div>
        </div>
      )}

      {recorderState === 'recording' && (
        <div className="py-8 space-y-6 animate-in fade-in duration-200">
          <div className="relative mx-auto w-24 h-24 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center">
            <span className="w-5 h-5 rounded-full bg-rose-600 animate-ping absolute" />
            <span className="w-5 h-5 rounded-full bg-rose-600 relative z-10" />
          </div>

          <div className="space-y-1">
            <div className="text-3xl sm:text-4xl font-bold tracking-tight font-mono text-[#1D1D1F]">
              {formatTime(seconds)}
            </div>
            <p className="text-xs sm:text-sm font-medium text-rose-600 animate-pulse">
              Recording in progress...
            </p>
          </div>

          {/* Visualizer */}
          <div className="max-w-md mx-auto py-2">
            <AudioVisualizer isRecording={true} />
          </div>

          <div>
            <Button
              size="lg"
              variant="danger"
              icon={<Square className="w-4 h-4" />}
              onClick={handleStopRecording}
              className="px-8 shadow-md"
            >
              Stop Recording
            </Button>
          </div>
        </div>
      )}

      {recorderState === 'recorded' && (
        <div className="py-6 space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-center gap-2 text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full w-fit mx-auto border border-emerald-200 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Recording Complete ✓</span>
          </div>

          {/* Metadata Card */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 text-left">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">
                Duration
              </span>
              <span className="text-sm font-bold text-[#1D1D1F] font-mono">
                {formatTime(seconds || 154)}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">
                Language
              </span>
              <span className="text-sm font-semibold text-[#1D1D1F]">
                {selectedLanguage}
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 block">
                Source File
              </span>
              <span className="text-xs font-medium text-neutral-700 truncate block">
                {uploadedFileName || 'live_voice_sample.webm'}
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button
              size="lg"
              variant="primary"
              loading={isAnalyzing}
              icon={<Sparkles className="w-4 h-4 text-amber-300" />}
              onClick={triggerAnalyze}
              className="w-full sm:w-auto px-8"
            >
              {isAnalyzing ? 'Analyzing with SAAS...' : 'Analyze with SAAS'}
            </Button>

            <Button
              size="lg"
              variant="outline"
              icon={<RotateCcw className="w-4 h-4 text-neutral-600" />}
              onClick={handleReset}
              disabled={isAnalyzing}
              className="w-full sm:w-auto"
            >
              Record Again
            </Button>
          </div>

          <p className="text-[11px] text-neutral-400">
            Supported audio formats: MP3, WAV, M4A, WebM (up to 50MB)
          </p>
        </div>
      )}
    </div>
  );
};
