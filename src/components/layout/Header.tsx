import React, { useState } from 'react';
import { Search, Bell, Menu, Sparkles, Mic, Plus } from 'lucide-react';
import { PageId } from './Sidebar';
import { NotificationsPopover } from './NotificationsPopover';
import { GlobalSearchModal } from './GlobalSearchModal';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, extraParam?: string) => void;
  onOpenMobileMenu?: () => void;
  onOpenMobileSidebar?: () => void;
  onOpenSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenMobileMenu,
  onOpenMobileSidebar,
  onOpenSearch,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  const handleOpenMobile = onOpenMobileSidebar || onOpenMobileMenu;

  const handleSearchClick = () => {
    if (onOpenSearch) {
      onOpenSearch();
    } else {
      setIsSearchOpen(true);
    }
  };

  const getPageTitle = (page: PageId) => {
    switch (page) {
      case 'dashboard':
        return 'Sales Workspace';
      case 'conversations':
        return 'Conversations';
      case 'voice':
        return 'Voice Assistant';
      case 'email':
        return 'Email Intelligence';
      case 'leads':
        return 'Lead Pipeline';
      case 'lead_details':
        return 'Lead Intelligence';
      case 'followups':
        return 'Follow-Ups';
      case 'handoffs':
        return 'Human Handoffs';
      case 'insights':
        return 'Sales Insights';
      case 'settings':
        return 'Settings';
      default:
        return 'SAAS';
    }
  };

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-8 bg-white/80 backdrop-blur-md border-b border-[#E5E5EA]">
        {/* Left Side: Mobile Hamburger & Current Page breadcrumb */}
        <div className="flex items-center gap-3">
          {handleOpenMobile && (
            <button
              onClick={handleOpenMobile}
              className="md:hidden p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-base sm:text-lg font-semibold text-[#1C1C1E] tracking-tight">
              {getPageTitle(currentPage)}
            </h1>
          </div>
        </div>

        {/* Right Side: Global Search trigger, Quick Record CTA, Notification Bell */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Global Search Bar Button */}
          <button
            onClick={handleSearchClick}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-100/80 border border-[#E5E5EA] text-neutral-500 hover:text-neutral-900 hover:border-neutral-300 hover:bg-white text-xs transition-all w-36 sm:w-56 justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-1.5 truncate">
              <Search className="w-3.5 h-3.5 text-neutral-400 group-hover:text-neutral-700" />
              <span className="truncate">Search SAAS...</span>
            </div>
            <kbd className="hidden sm:inline-block text-[10px] bg-white px-1.5 py-0.5 rounded border border-[#E5E5EA] text-neutral-400 font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Quick Voice Assistant CTA */}
          <button
            onClick={() => onNavigate('voice')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-[#1C1C1E] text-white hover:bg-black shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <Mic className="w-3.5 h-3.5 text-rose-400" />
            <span>Record Call</span>
          </button>

          {/* Notification Bell with Badge */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              className="relative p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white animate-pulse" />
            </button>

            {isNotificationsOpen && (
              <NotificationsPopover
                onClose={() => setIsNotificationsOpen(false)}
                onNavigate={(page, id) => {
                  setIsNotificationsOpen(false);
                  onNavigate(page, id);
                }}
              />
            )}
          </div>
        </div>
      </header>

      {/* Global Search Dialog Modal (when self-handled) */}
      {!onOpenSearch && (
        <GlobalSearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
          onSelectResult={(page, id) => {
            setIsSearchOpen(false);
            onNavigate(page, id);
          }}
        />
      )}
    </>
  );
};
