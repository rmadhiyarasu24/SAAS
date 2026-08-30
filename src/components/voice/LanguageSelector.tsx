import React from 'react';
import { Globe, ChevronDown } from 'lucide-react';

interface LanguageSelectorProps {
  value: string;
  onChange: (lang: string) => void;
  className?: string;
}

export const languages = [
  { label: 'Auto Detect', value: 'Auto Detect', native: 'Auto' },
  { label: 'English', value: 'English', native: 'English' },
  { label: 'Tamil', value: 'Tamil', native: 'தமிழ்' },
  { label: 'Hindi', value: 'Hindi', native: 'हिन्दी' },
  { label: 'Telugu', value: 'Telugu', native: 'తెలుగు' },
  { label: 'Malayalam', value: 'Malayalam', native: 'മലയാളം' },
  { label: 'Kannada', value: 'Kannada', native: 'ಕನ್ನಡ' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  value,
  onChange,
  className = '',
}) => {
  return (
    <div className={`relative inline-block text-left ${className}`}>
      <div className="flex items-center gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
          Language
        </label>
        <div className="relative">
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="appearance-none bg-white hover:bg-neutral-50 border border-neutral-200/90 text-[#1D1D1F] text-xs font-medium py-1.5 pl-3 pr-8 rounded-xl shadow-2xs focus:outline-none focus:ring-2 focus:ring-black cursor-pointer transition-all"
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label} {lang.native !== 'Auto' && lang.native !== lang.label ? `(${lang.native})` : ''}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-neutral-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};
