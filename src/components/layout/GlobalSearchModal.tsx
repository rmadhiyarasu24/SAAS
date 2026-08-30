import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Users, MessageSquareText, Clock, Mic, Mail, ArrowRight } from 'lucide-react';
import { initialLeads, initialConversations, initialFollowUps } from '../../data/mockData';
import { PageId } from './Sidebar';
import { Badge } from '../common/Badge';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult: (page: PageId, extraId?: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectResult,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onSelectResult('leads'); // will trigger open via parent or custom hook
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onSelectResult]);

  if (!isOpen) return null;

  const normalizedQuery = query.toLowerCase().trim();

  const filteredLeads = normalizedQuery
    ? initialLeads.filter(
        (l) =>
          l.customerName.toLowerCase().includes(normalizedQuery) ||
          l.product.toLowerCase().includes(normalizedQuery) ||
          l.intent.toLowerCase().includes(normalizedQuery) ||
          l.industry.toLowerCase().includes(normalizedQuery)
      )
    : initialLeads.slice(0, 3);

  const filteredConversations = normalizedQuery
    ? initialConversations.filter(
        (c) =>
          c.customerName.toLowerCase().includes(normalizedQuery) ||
          c.product.toLowerCase().includes(normalizedQuery) ||
          c.language.toLowerCase().includes(normalizedQuery) ||
          c.snippet.toLowerCase().includes(normalizedQuery)
      )
    : initialConversations.slice(0, 3);

  const filteredFollowUps = normalizedQuery
    ? initialFollowUps.filter(
        (f) =>
          f.customerName.toLowerCase().includes(normalizedQuery) ||
          f.product.toLowerCase().includes(normalizedQuery) ||
          f.reason.toLowerCase().includes(normalizedQuery)
      )
    : initialFollowUps.slice(0, 2);

  const hasResults =
    filteredLeads.length > 0 ||
    filteredConversations.length > 0 ||
    filteredFollowUps.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-24">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-neutral-200/80 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-150">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-200/80 bg-[#FAFAFA]">
          <Search className="w-5 h-5 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers, leads, conversations, follow-ups..."
            className="w-full bg-transparent text-sm sm:text-base text-[#1D1D1F] placeholder-neutral-400 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-neutral-400 hover:text-neutral-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block text-[11px] bg-neutral-200/80 px-2 py-0.5 rounded text-neutral-500 font-mono">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {!hasResults ? (
            <div className="py-12 text-center text-neutral-400 text-sm">
              No matching records found for "{query}".
            </div>
          ) : (
            <>
              {/* Leads */}
              {filteredLeads.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2 px-2">
                    <span className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" /> Leads & Prospects
                    </span>
                    <span>{filteredLeads.length} items</span>
                  </div>
                  <div className="space-y-1">
                    {filteredLeads.map((lead) => (
                      <div
                        key={lead.id}
                        onClick={() => onSelectResult('lead_details', lead.id)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-50 cursor-pointer border border-transparent hover:border-neutral-200/60 transition-all group"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#1D1D1F]">
                              {lead.customerName}
                            </span>
                            <span className="text-xs text-neutral-400">·</span>
                            <span className="text-xs text-neutral-600 truncate">
                              {lead.product}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-400 truncate mt-0.5">
                            {lead.intent} · Next action: {lead.nextBestAction}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-3">
                          <Badge variant="priority" priority={lead.priority} />
                          <ArrowRight className="w-3.5 h-3.5 text-neutral-300 group-hover:text-neutral-700 transition-colors" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Conversations */}
              {filteredConversations.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2 px-2">
                    <span className="flex items-center gap-1.5">
                      <MessageSquareText className="w-3.5 h-3.5" /> Conversations & Recordings
                    </span>
                    <span>{filteredConversations.length} items</span>
                  </div>
                  <div className="space-y-1">
                    {filteredConversations.map((conv) => (
                      <div
                        key={conv.id}
                        onClick={() => onSelectResult('conversations', conv.id)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-50 cursor-pointer border border-transparent hover:border-neutral-200/60 transition-all group"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#1D1D1F]">
                              {conv.customerName}
                            </span>
                            <Badge variant="channel" channel={conv.channel} size="sm" />
                            <span className="text-xs text-neutral-400">
                              {conv.language}
                            </span>
                          </div>
                          <p className="text-xs text-neutral-500 truncate mt-0.5">
                            {conv.snippet}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0 ml-3">
                          <Badge variant="priority" priority={conv.priority} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Follow-Ups */}
              {filteredFollowUps.length > 0 && (
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2 px-2">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> Follow-Up Actions
                    </span>
                    <span>{filteredFollowUps.length} items</span>
                  </div>
                  <div className="space-y-1">
                    {filteredFollowUps.map((fu) => (
                      <div
                        key={fu.id}
                        onClick={() => onSelectResult('followups', fu.id)}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-50 cursor-pointer border border-transparent hover:border-neutral-200/60 transition-all group"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#1D1D1F]">
                              {fu.customerName}
                            </span>
                            <span className="text-xs text-neutral-500 truncate">
                              ({fu.product})
                            </span>
                          </div>
                          <p className="text-xs text-neutral-500 truncate mt-0.5">
                            {fu.nextAction}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md">
                          {fu.dueDate}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-400">
          <div className="flex items-center gap-3">
            <span>Navigation:</span>
            <span><kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-neutral-200">↑</kbd> <kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-neutral-200">↓</kbd> to select</span>
            <span><kbd className="font-mono bg-white px-1.5 py-0.5 rounded border border-neutral-200">↵</kbd> to open</span>
          </div>
          <span>Universal Search</span>
        </div>
      </div>
    </div>
  );
};
