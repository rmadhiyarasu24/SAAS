import React, { useEffect, useState } from 'react';

interface AudioVisualizerProps {
  isRecording: boolean;
  barCount?: number;
  className?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isRecording,
  barCount = 28,
  className = '',
}) => {
  const [heights, setHeights] = useState<number[]>(() =>
    Array.from({ length: barCount }, () => 15)
  );

  useEffect(() => {
    if (!isRecording) {
      setHeights(Array.from({ length: barCount }, () => 8));
      return;
    }

    const interval = setInterval(() => {
      setHeights(
        Array.from({ length: barCount }, (_, i) => {
          // Dynamic undulating wave pattern
          const base = Math.sin((i / barCount) * Math.PI) * 55;
          const randomJitter = Math.random() * 35;
          return Math.max(12, Math.min(85, base + randomJitter));
        })
      );
    }, 90);

    return () => clearInterval(interval);
  }, [isRecording, barCount]);

  return (
    <div className={`flex items-center justify-center gap-1 h-20 px-4 ${className}`}>
      {heights.map((h, i) => (
        <div
          key={i}
          className={`w-1.5 rounded-full transition-all duration-75 ${
            isRecording
              ? 'bg-gradient-to-t from-neutral-800 to-neutral-500'
              : 'bg-neutral-200'
          }`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
};
