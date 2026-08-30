import React, { useState, useEffect } from 'react';
import { Conversation } from '../types';
import { getConversations } from '../services/conversationService';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { Search, Mic, Mail, MessageSquare, AlertTriangle, Play, Sparkles, Send } from 'lucide-react';
import { GenerateMessageModal } from '../components/followups/GenerateMessageModal';

interface ConversationsProps {
  initialSelectedId?: string;
}

export const Conversations: React.FC<ConversationsProps> = ({ initialSelectedId }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [channelFilter, setChannelFilter] = useState<'all' | 'voice' | 'email' | 'text'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);
  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);

  useEffect(() => {
    getConversations().then((data) => {
      setConversations(data);
      if (initialSelectedId) {
        const found = data.find((c) => c.id === initialSelectedId);
        if (found) setSelectedConv(found);
      }
    });
  }, [initialSelectedId]);

  const filtered = conversations.filter((conv) => {
    const matchesChannel = channelFilter === 'all' || conv.channel === channelFilter;
    const matchesSearch =
      conv.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.snippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.language.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesChannel && matchesSearch;
  });

  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'voice':
        return <Mic className="w-3.5 h-3.5" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5" />;
      case 'text':
        return <MessageSquare className="w-3.5 h-3.5" />;
      default:
        return <MessageSquare className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
      {/* Top Header */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
          Conversations & Recordings
        </h2>
        <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
          Omnichannel interaction history parsed and indexed by SAAS.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-2 bg-white rounded-2xl border border-neutral-200/80 shadow-2xs">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations by customer, snippet, or language..."
            className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm text-[#1D1D1F] placeholder-neutral-400 focus:outline-none bg-transparent"
          />
        </div>

        {/* Channel Filter Pills */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 px-2">
          {(['all', 'voice', 'email', 'text'] as const).map((ch) => (
            <button
              key={ch}
              onClick={() => setChannelFilter(ch)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                channelFilter === ch
                  ? 'bg-black text-white shadow-2xs'
                  : 'text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {ch !== 'all' && getChannelIcon(ch)}
              <span>{ch === 'all' ? 'All Channels' : ch}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Conversations Table */}
      <div className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-100 bg-[#FAFAFC] text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                <th className="py-3.5 pl-6 font-medium">Customer</th>
                <th className="py-3.5 px-4 font-medium">Channel</th>
                <th className="py-3.5 px-4 font-medium">Product / Snippet</th>
                <th className="py-3.5 px-4 font-medium">Intent</th>
                <th className="py-3.5 px-4 font-medium">Priority</th>
                <th className="py-3.5 pr-6 text-right font-medium">Date & Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-neutral-400">
                    No conversations found.
                  </td>
                </tr>
              ) : (
                filtered.map((conv) => (
                  <tr
                    key={conv.id}
                    onClick={() => setSelectedConv(conv)}
                    className="group hover:bg-[#FAFAFC] cursor-pointer transition-colors"
                  >
                    {/* Customer */}
                    <td className="py-4 pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-neutral-100 font-semibold text-neutral-700 flex items-center justify-center text-xs shrink-0">
                          {conv.customerName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-[#1D1D1F] group-hover:text-black flex items-center gap-1.5">
                            <span>{conv.customerName}</span>
                            {conv.requiresHandoff && (
                              <span title="Human Review Needed" className="text-amber-600">
                                <AlertTriangle className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-neutral-400">
                            {conv.language}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Channel */}
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-700 font-semibold text-[11px]">
                        {getChannelIcon(conv.channel)}
                        <span className="capitalize">{conv.channel}</span>
                      </span>
                    </td>

                    {/* Product & Snippet */}
                    <td className="py-4 px-4 max-w-xs sm:max-w-md">
                      <div className="font-semibold text-[#1D1D1F]">{conv.product}</div>
                      <div className="text-[11px] text-neutral-500 truncate mt-0.5">
                        "{conv.snippet}"
                      </div>
                    </td>

                    {/* Intent */}
                    <td className="py-4 px-4">
                      <span className="font-medium text-neutral-800">{conv.intent}</span>
                    </td>

                    {/* Priority */}
                    <td className="py-4 px-4">
                      <Badge variant="priority" priority={conv.priority} />
                    </td>

                    {/* Date/Time */}
                    <td className="py-4 pr-6 text-right text-neutral-400 font-medium">
                      {conv.time}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conversation Detail Modal */}
      {selectedConv && (
        <Modal
          isOpen={Boolean(selectedConv)}
          onClose={() => setSelectedConv(null)}
          title={`${selectedConv.customerName} — ${selectedConv.product}`}
          subtitle={`${selectedConv.language} ${selectedConv.channel} interaction on ${selectedConv.time}`}
          maxWidth="lg"
        >
          <div className="space-y-4">
            {/* Audio Playback or Channel preview */}
            {selectedConv.channel === 'voice' && (
              <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-neutral-800 block">Recorded Voice Call</span>
                  <span className="text-[11px] text-neutral-400">
                    Language: {selectedConv.language} · Transcribed via SAAS
                  </span>
                </div>
                <Button size="sm" variant="outline" icon={<Play className="w-3.5 h-3.5" />}>
                  Play Audio
                </Button>
              </div>
            )}

            {/* Transcript Snippet */}
            <div className="p-4 rounded-xl bg-white border border-neutral-200/80">
              <span className="text-[10px] font-bold uppercase text-neutral-400 tracking-wider block mb-1.5">
                Full Interaction Transcript
              </span>
              <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed font-sans whitespace-pre-line">
                {selectedConv.snippet}
              </p>
            </div>

            {/* AI Extracted Intent & Priority */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/60">
                <span className="text-neutral-400 block mb-1">Commercial Intent:</span>
                <span className="font-semibold text-neutral-900">{selectedConv.intent}</span>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200/60">
                <span className="text-neutral-400 block mb-1">Priority:</span>
                <Badge variant="priority" priority={selectedConv.priority} />
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
              <Button variant="outline" size="sm" onClick={() => setSelectedConv(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={<Send className="w-3.5 h-3.5" />}
                onClick={() => setIsFollowUpModalOpen(true)}
              >
                Draft Follow-Up
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Follow-up draft modal */}
      {isFollowUpModalOpen && selectedConv && (
        <GenerateMessageModal
          isOpen={isFollowUpModalOpen}
          onClose={() => setIsFollowUpModalOpen(false)}
          customerName={selectedConv.customerName}
          product={selectedConv.product}
          nextAction={`Follow up regarding ${selectedConv.intent}`}
          initialMessage={`Hi ${selectedConv.customerName.split(' ')[0]},\n\nThank you for reaching out regarding the ${selectedConv.product}. I am following up with the requested details.\n\nBest regards,\nSAAS Sales Team`}
        />
      )}
    </div>
  );
};
