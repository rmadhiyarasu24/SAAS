import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface ConfidenceIndicatorProps {
  confidence: number;
  label?: string;
  showDetails?: boolean;
  className?: string;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({
  confidence,
  label = 'Analysis Confidence',
  showDetails = true,
  className = '',
}) => {
  const isHigh = confidence >= 75;
  const isMedium = confidence >= 55 && confidence < 75;

  let colorScheme = {
    barBg: 'bg-emerald-500',
    badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    title: 'High Confidence',
    desc: 'SAAS parsed voice acoustics and semantic intent with high certainty.',
  };

  if (!isHigh && !isMedium) {
    colorScheme = {
      barBg: 'bg-amber-500',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
      title: 'Low Confidence (Human Review Required)',
      desc: 'Audio clarity or dialect ambiguity requires routing to a regional representative. SAAS will not guess what the customer said.',
    };
  } else if (isMedium) {
    colorScheme = {
      barBg: 'bg-sky-500',
      badgeBg: 'bg-sky-50 text-sky-800 border-sky-200',
      title: 'Moderate Confidence',
      desc: 'Sufficient confidence for drafting next steps; manual verification recommended.',
    };
  }

  return (
    <div className={`p-4 rounded-xl bg-neutral-50/80 border border-neutral-200/80 ${className}`}>
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#1D1D1F]">{confidence}%</span>
          <span
            className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium border ${colorScheme.badgeBg}`}
          >
            {isHigh ? (
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            ) : (
              <AlertTriangle className="w-3 h-3 text-amber-600" />
            )}
            {isHigh ? 'High' : isMedium ? 'Medium' : 'Low'}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-neutral-200/80 h-2 rounded-full overflow-hidden mb-2">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorScheme.barBg}`}
          style={{ width: `${Math.min(Math.max(confidence, 5), 100)}%` }}
        />
      </div>

      {showDetails && (
        <p className="text-xs text-neutral-600 leading-relaxed mt-1">{colorScheme.desc}</p>
      )}
    </div>
  );
};
