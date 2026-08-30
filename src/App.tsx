import React, { useState, useEffect } from 'react';
import { Sidebar, PageId } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';

// Pages
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { VoiceAssistant } from './pages/VoiceAssistant';
import { EmailIntelligence } from './pages/EmailIntelligence';
import { Leads } from './pages/Leads';
import { FollowUps } from './pages/FollowUps';
import { Handoffs } from './pages/Handoffs';
import { Conversations } from './pages/Conversations';
import { Insights } from './pages/Insights';
import { Settings } from './pages/Settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId | 'landing'>('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [extraId, setExtraId] = useState<string | undefined>(undefined);

  // Counts for badges
  const [handoffsCount, setHandoffsCount] = useState(3);
  const [followupsCount, setFollowupsCount] = useState(8);

  const handleNavigate = (page: PageId | 'landing', extra?: string) => {
    setCurrentPage(page);
    setExtraId(extra);
    setIsMobileSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSearchResult = (page: PageId, extra?: string) => {
    setIsSearchOpen(false);
    handleNavigate(page, extra);
  };

  // If in Landing view
  if (currentPage === 'landing') {
    return (
      <Landing
        onStartApp={() => handleNavigate('dashboard')}
        onNavigateToFeature={(feat) => handleNavigate(feat)}
      />
    );
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'voice':
        return <VoiceAssistant onNavigate={handleNavigate} />;
      case 'email':
        return <EmailIntelligence onNavigate={handleNavigate} />;
      case 'leads':
        return <Leads initialSelectedLeadId={extraId} />;
      case 'followups':
        return <FollowUps />;
      case 'handoffs':
        return <Handoffs />;
      case 'conversations':
        return <Conversations initialSelectedId={extraId} />;
      case 'insights':
        return <Insights />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F7] flex text-[#1C1C1E] selection:bg-neutral-900 selection:text-white font-sans antialiased">
      {/* Sidebar for Desktop & Mobile */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        handoffsCount={handoffsCount}
        followupsCount={followupsCount}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <Header
          currentPage={currentPage}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* Page Main Content Container */}
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {renderCurrentPage()}
        </main>
      </div>

      {/* Global Universal Search (Cmd+K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectResult={handleSelectSearchResult}
      />
    </div>
  );
}
