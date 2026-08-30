import React, { useState } from 'react';
import {
  LayoutDashboard,
  MessageSquareText,
  Users,
  Clock,
  AlertTriangle,
  BarChart3,
  Settings,
  ChevronDown,
  ChevronRight,
  Mic,
  Mail,
  MessageSquare,
  Sparkles,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

export type PageId =
  | 'landing'
  | 'dashboard'
  | 'conversations'
  | 'voice'
  | 'email'
  | 'leads'
  | 'lead_details'
  | 'followups'
  | 'handoffs'
  | 'insights'
  | 'settings';

interface SidebarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, extraParam?: string) => void;
  conversationSubChannel?: 'all' | 'voice' | 'email' | 'text';
  onSubChannelSelect?: (channel: 'all' | 'voice' | 'email' | 'text') => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  unreadHandoffCount?: number;
  overdueFollowUpCount?: number;
  handoffsCount?: number;
  followupsCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  conversationSubChannel = 'all',
  onSubChannelSelect,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  unreadHandoffCount = 2,
  overdueFollowUpCount = 3,
  handoffsCount,
  followupsCount,
}) => {
  const [conversationsExpanded, setConversationsExpanded] = useState(true);

  const effectiveHandoffs = handoffsCount ?? unreadHandoffCount;
  const effectiveFollowups = followupsCount ?? overdueFollowUpCount;

  const navItems = [
    {
      id: 'dashboard' as PageId,
      label: 'Dashboard',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'conversations' as PageId,
      label: 'Conversations',
      icon: <MessageSquareText className="w-4 h-4" />,
      hasSubmenu: true,
      subItems: [
        {
          label: 'Voice Assistant',
          target: 'voice' as PageId,
          icon: <Mic className="w-3.5 h-3.5 text-neutral-500" />,
        },
        {
          label: 'Email Intelligence',
          target: 'email' as PageId,
          icon: <Mail className="w-3.5 h-3.5 text-neutral-500" />,
        },
        {
          label: 'All Logs (Voice/Email/Text)',
          target: 'conversations' as PageId,
          icon: <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />,
        },
      ],
    },
    {
      id: 'leads' as PageId,
      label: 'Leads',
      icon: <Users className="w-4 h-4" />,
    },
    {
      id: 'followups' as PageId,
      label: 'Follow-Ups',
      icon: <Clock className="w-4 h-4" />,
      badge: effectiveFollowups > 0 ? `${effectiveFollowups}` : undefined,
      badgeColor: 'bg-rose-500 text-white',
    },
    {
      id: 'handoffs' as PageId,
      label: 'Handoffs',
      icon: <AlertTriangle className="w-4 h-4" />,
      badge: effectiveHandoffs > 0 ? `${effectiveHandoffs}` : undefined,
      badgeColor: 'bg-amber-500 text-white',
    },
    {
      id: 'insights' as PageId,
      label: 'Insights',
      icon: <BarChart3 className="w-4 h-4" />,
    },
    {
      id: 'settings' as PageId,
      label: 'Settings',
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  const handleNavClick = (target: PageId) => {
    onNavigate(target);
    if (isMobileOpen) onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E5E5EA] select-none shadow-[1px_0_3px_rgba(0,0,0,0.02)]">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E5EA]">
        <button
          onClick={() => handleNavClick('landing')}
          className="flex items-center gap-2.5 text-left focus:outline-none group"
          title="View Landing Page"
        >
          <div className="w-7 h-7 rounded-lg bg-[#1C1C1E] text-white flex items-center justify-center font-bold text-xs tracking-tight shadow-xs group-hover:scale-105 transition-transform">
            S
          </div>
          {!isCollapsed && (
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base tracking-tight text-[#1C1C1E]">SAAS</span>
                <span className="text-[10px] uppercase font-semibold px-1.5 py-0.2 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 -mt-0.5 font-medium">Sales Assistant</p>
            </div>
          )}
        </button>

        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="hidden md:flex p-1.5 text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            currentPage === item.id ||
            (item.id === 'conversations' && (currentPage === 'voice' || currentPage === 'email'));

          return (
            <div key={item.id} className="space-y-0.5">
              <button
                onClick={() => {
                  if (item.hasSubmenu) {
                    if (isCollapsed && onToggleCollapse) {
                      onToggleCollapse();
                      setConversationsExpanded(true);
                    } else {
                      setConversationsExpanded(!conversationsExpanded);
                    }
                  } else {
                    handleNavClick(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive && !item.hasSubmenu
                    ? 'bg-neutral-900 text-white font-semibold shadow-xs'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-[#1C1C1E]'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`shrink-0 ${isActive && !item.hasSubmenu ? 'text-white' : 'text-neutral-500'}`}>
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!isCollapsed && (
                  <div className="flex items-center gap-1.5 ml-2">
                    {item.badge && (
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${item.badgeColor}`}>
                        {item.badge}
                      </span>
                    )}
                    {item.hasSubmenu && (
                      <span className={isActive ? 'text-neutral-400' : 'text-neutral-400'}>
                        {conversationsExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </span>
                    )}
                  </div>
                )}
              </button>

              {/* Submenu for Conversations */}
              {item.hasSubmenu && conversationsExpanded && !isCollapsed && (
                <div className="pl-6 pr-1 py-1 space-y-1">
                  {item.subItems?.map((sub) => {
                    const isSubActive =
                      (sub.target === 'voice' && currentPage === 'voice') ||
                      (sub.target === 'email' && currentPage === 'email') ||
                      (sub.target === 'conversations' && currentPage === 'conversations');

                    return (
                      <button
                        key={sub.label}
                        onClick={() => handleNavClick(sub.target)}
                        className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors text-left ${
                          isSubActive
                            ? 'bg-neutral-100 text-[#1C1C1E] font-semibold border border-neutral-200/80'
                            : 'text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900'
                        }`}
                      >
                        {sub.icon}
                        <span className="truncate">{sub.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Subtle Switcher to Landing Page */}
      <div className="px-3 py-2 border-t border-[#E5E5EA]">
        <button
          onClick={() => handleNavClick('landing')}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
          title="Back to Landing Page"
        >
          <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
          {!isCollapsed && <span>View Overview</span>}
        </button>
      </div>

      {/* Bottom User Card */}
      <div className="p-3 border-t border-[#E5E5EA] bg-[#F9F9FB]">
        <div
          onClick={() => handleNavClick('settings')}
          className={`flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-200/40 cursor-pointer transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <div className="relative shrink-0">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              alt="Arun Kumar"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-black/10"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[#1C1C1E] truncate">Arun Kumar</p>
              <p className="text-[11px] text-neutral-400 truncate">Sales Representative</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block transition-all duration-200 shrink-0 h-screen sticky top-0 ${
          isCollapsed ? 'w-18' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop & Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
