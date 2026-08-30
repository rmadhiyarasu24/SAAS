import React from 'react';
import { Conversation } from '../../types';
import { Badge } from '../common/Badge';
import { Mic, Mail, MessageSquare, ArrowRight, AlertTriangle } from 'lucide-react';

interface RecentConversationsListProps {
  conversations: Conversation[];
  onSelectConversation: (conv: Conversation) => void;
  onViewAllConversations: () => void;
}

export const RecentConversationsList: React.FC<RecentConversationsListProps> = ({
  conversations,
  onSelectConversation,
  onViewAllConversations,
}) => {
  const getChannelIcon = (channel: string) => {
    switch (channel) {
      case 'voice':
        return <Mic className="w-3.5 h-3.5 text-neutral-600" />;
      case 'email':
        return <Mail className="w-3.5 h-3.5 text-neutral-600" />;
      case 'text':
        return <MessageSquare className="w-3.5 h-3.5 text-neutral-600" />;
      default:
        return <MessageSquare className="w-3.5 h-3.5 text-neutral-600" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-neutral-200/70 p-5 sm:p-6 shadow-2xs">
      <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-4">
        <div>
          <h3 className="text-base sm:text-lg font-semibold text-[#1D1D1F] tracking-tight">
            Recent Conversations
          </h3>
          <p className="text-xs text-neutral-500 mt-0.5">
            Voice calls, emails, and messages parsed by SAAS
          </p>
        </div>
        <button
          onClick={onViewAllConversations}
          className="text-xs font-semibold text-neutral-600 hover:text-black flex items-center gap-1 transition-colors group"
        >
          <span>View all</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Table-like clean list with responsive cards */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-neutral-100 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              <th className="pb-3 pl-2 font-medium">Customer</th>
              <th className="pb-3 px-3 font-medium">Channel</th>
              <th className="pb-3 px-3 font-medium">Intent</th>
              <th className="pb-3 px-3 font-medium">Priority</th>
              <th className="pb-3 pr-2 text-right font-medium">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-100 text-xs">
            {conversations.slice(0, 5).map((conv) => (
              <tr
                key={conv.id}
                onClick={() => onSelectConversation(conv)}
                className="group hover:bg-[#FAFAFC] cursor-pointer transition-colors"
              >
                {/* Customer */}
                <td className="py-3.5 pl-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center font-semibold text-neutral-700 text-xs shrink-0">
                      {conv.customerName.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-[#1D1D1F] group-hover:text-black flex items-center gap-1.5">
                        <span>{conv.customerName}</span>
                        {conv.requiresHandoff && (
                          <span
                            title="Requires Human Review"
                            className="inline-flex text-amber-600"
                          >
                            <AlertTriangle className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-neutral-400 font-normal">
                        {conv.product}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Channel */}
                <td className="py-3.5 px-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-neutral-100 text-neutral-700 font-medium text-[11px]">
                    {getChannelIcon(conv.channel)}
                    <span className="capitalize">{conv.channel}</span>
                  </span>
                </td>

                {/* Intent */}
                <td className="py-3.5 px-3">
                  <span className="font-medium text-neutral-700">{conv.intent}</span>
                </td>

                {/* Priority */}
                <td className="py-3.5 px-3">
                  <Badge variant="priority" priority={conv.priority} />
                </td>

                {/* Time & Action */}
                <td className="py-3.5 pr-2 text-right text-neutral-400 group-hover:text-neutral-700 font-medium text-[11px]">
                  <span>{conv.time}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
