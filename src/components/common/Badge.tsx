import React from 'react';
import { Priority, PurchaseIntent, Channel, Sentiment } from '../../types';
import { Mic, Mail, MessageSquare, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'priority' | 'channel' | 'intent' | 'status' | 'neutral' | 'confidence';
  priority?: Priority;
  channel?: Channel;
  intent?: PurchaseIntent;
  sentiment?: Sentiment;
  confidence?: number;
  className?: string;
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  priority,
  channel,
  intent,
  confidence,
  className = '',
  size = 'sm',
}) => {
  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  if (variant === 'priority' && priority) {
    if (priority === 'HIGH') {
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-rose-50 text-rose-700 border border-rose-200/70 ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
          HIGH
        </span>
      );
    }
    if (priority === 'MEDIUM') {
      return (
        <span
          className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-amber-50 text-amber-700 border border-amber-200/70 ${sizeClasses} ${className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          MEDIUM
        </span>
      );
    }
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200 ${sizeClasses} ${className}`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-neutral-400" />
        LOW
      </span>
    );
  }

  if (variant === 'channel' && channel) {
    const iconMap = {
      voice: <Mic className="w-3 h-3 text-neutral-600" />,
      email: <Mail className="w-3 h-3 text-neutral-600" />,
      text: <MessageSquare className="w-3 h-3 text-neutral-600" />,
    };
    const labelMap = {
      voice: 'Voice',
      email: 'Email',
      text: 'Text',
    };
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full bg-neutral-100/90 text-neutral-800 border border-neutral-200/80 ${sizeClasses} ${className}`}
      >
        {iconMap[channel]}
        <span>{labelMap[channel]}</span>
      </span>
    );
  }

  if (variant === 'intent' && intent) {
    const colors = {
      HIGH: 'bg-emerald-50 text-emerald-800 border-emerald-200/70',
      MEDIUM: 'bg-sky-50 text-sky-800 border-sky-200/70',
      LOW: 'bg-neutral-100 text-neutral-700 border-neutral-200',
    };
    return (
      <span
        className={`inline-flex items-center gap-1 font-medium rounded-full border ${colors[intent]} ${sizeClasses} ${className}`}
      >
        <span>{intent} INTENT</span>
      </span>
    );
  }

  if (variant === 'confidence' && typeof confidence === 'number') {
    const isHigh = confidence >= 75;
    return (
      <span
        className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${
          isHigh
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
            : 'bg-amber-50 text-amber-800 border-amber-200'
        } ${sizeClasses} ${className}`}
      >
        {isHigh ? (
          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
        ) : (
          <AlertTriangle className="w-3 h-3 text-amber-600" />
        )}
        <span>{confidence}% Confidence</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full bg-neutral-100 text-neutral-700 border border-neutral-200 ${sizeClasses} ${className}`}
    >
      {children}
    </span>
  );
};
