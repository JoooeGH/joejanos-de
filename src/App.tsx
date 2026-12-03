import { useEffect, useState } from 'react';
import { CookieNotice } from './components/CookieNotice';
import { DownloadsSection } from './components/DownloadsSection';
import { FocusBento } from './components/FocusBento';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LegalModal, type LegalView } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { SocialsSection } from './components/SocialsSection';

const NOTICE_STORAGE_KEY = 'joejanos_privacy_notice_ack';

function getInitialLegalView(): LegalView | null {
  if (typeof window === 'undefined') return null;
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/imprint') return 'imprint';
  if (path === '/privacy') return 'privacy';
  return null;
}

function getInitialNoticeVisibility(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(NOTICE_STORAGE_KEY) !== '1';
  } catch {
    return true;
  }
}

export default function App() {
  const [legalView, setLegalView] = useState<LegalView | null>(getInitialLegalView);
  const [showCookieNotice, setShowCookieNotice] = useState<boolean>(getInitialNoticeVisibility);

  useEffect(() => {
    const handlePopState = () => {
      setLegalView(getInitialLegalView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const openLegal = (view: LegalView) => {
    setLegalView(view);
    const targetPath = view === 'imprint' ? '/imprint' : '/privacy';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ legalView: view }, '', targetPath);
    }
  };

  const closeLegal = () => {
    setLegalView(null);
    if (window.location.pathname === '/imprint' || window.location.pathname === '/privacy') {
      window.history.pushState({}, '', '/');
    }
  };

  const acknowledgeNotice = () => {
    try {
      window.localStorage.setItem(NOTICE_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors in strict privacy browsing modes
    }
    setShowCookieNotice(false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar onNavigateHome={closeLegal} />

      <main>
        <Hero />
        <FocusBento />
        <DownloadsSection />
        <SocialsSection />
      </main>

      <Footer
        onOpenLegal={openLegal}
        onOpenCookieNotice={() => setShowCookieNotice(true)}
      />

      <CookieNotice
        visible={showCookieNotice}
        onAcknowledge={acknowledgeNotice}
        onOpenPrivacy={() => openLegal('privacy')}
      />

      <LegalModal
        activeView={legalView}
        onSelectView={openLegal}
        onClose={closeLegal}
      />
    </div>
  );
}
