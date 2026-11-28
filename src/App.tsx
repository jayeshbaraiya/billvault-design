/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AppPage } from './config/navigation';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Features } from './components/Features';
import { ProductShowcase } from './components/ProductShowcase';
import { HowItWorks } from './components/HowItWorks';
import { SecuritySection } from './components/SecuritySection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { DownloadPage } from './pages/DownloadPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { ContactPage } from './pages/ContactPage';
import { DownloadModal, TrialModal, LegalModal } from './components/Modals';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.includes('/download') || hash === '#download') {
        return 'download';
      }
      if (path.includes('/privacy-policy') || hash === '#privacy-policy') {
        return 'privacy-policy';
      }
      if (path.includes('/terms') || hash === '#terms') {
        return 'terms';
      }
      if (path.includes('/contact') || hash === '#contact') {
        return 'contact';
      }
    }
    return 'home';
  });

  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('free-trial');
  const [legalModalState, setLegalModalState] = useState<{
    isOpen: boolean;
    type: 'privacy' | 'terms';
  }>({
    isOpen: false,
    type: 'privacy',
  });

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (path.includes('/download') || hash === '#download') {
        setCurrentPage('download');
      } else if (path.includes('/privacy-policy') || hash === '#privacy-policy') {
        setCurrentPage('privacy-policy');
      } else if (path.includes('/terms') || hash === '#terms') {
        setCurrentPage('terms');
      } else if (path.includes('/contact') || hash === '#contact') {
        setCurrentPage('contact');
      } else {
        setCurrentPage('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: AppPage, hash?: string) => {
    setCurrentPage(page);
    let newUrl = '/';
    if (page === 'download') newUrl = '/download';
    else if (page === 'privacy-policy') newUrl = '/privacy-policy';
    else if (page === 'terms') newUrl = '/terms';
    else if (page === 'contact') newUrl = '/contact';
    else if (hash) newUrl = hash;

    try {
      window.history.pushState({}, '', newUrl);
    } catch {
      // Fallback for sandboxed iframes
    }

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          const navOffset = 88;
          const pos = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: pos - navOffset, behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenTrial = (planId: string = 'free-trial') => {
    setSelectedPlanId(planId);
    setTrialModalOpen(true);
  };

  const handleOpenDownload = () => {
    setDownloadModalOpen(true);
  };

  const handleOpenLegal = (type: 'privacy' | 'terms') => {
    navigate(type === 'privacy' ? 'privacy-policy' : 'terms');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] selection:bg-blue-100 selection:text-blue-900">
      {/* 1. Shared Sticky Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenTrialModal={() => handleOpenTrial('free-trial')}
      />

      {/* Page Routing */}
      {currentPage === 'download' ? (
        <DownloadPage
          onOpenDownloadModal={handleOpenDownload}
          onOpenTrialModal={() => handleOpenTrial('free-trial')}
          onNavigateHome={(hash) => navigate('home', hash)}
        />
      ) : currentPage === 'privacy-policy' ? (
        <PrivacyPolicyPage
          onNavigateHome={(hash) => navigate('home', hash)}
          onOpenContact={() => navigate('contact')}
        />
      ) : currentPage === 'terms' ? (
        <TermsPage
          onNavigateHome={(hash) => navigate('home', hash)}
          onOpenContact={() => navigate('contact')}
        />
      ) : currentPage === 'contact' ? (
        <ContactPage
          onNavigateHome={(hash) => navigate('home', hash)}
          onNavigateDownload={() => navigate('download')}
          onNavigatePrivacy={() => navigate('privacy-policy')}
          onOpenTrialModal={() => handleOpenTrial('free-trial')}
        />
      ) : (
        /* Home Page Sections */
        <main className="flex-1">
          {/* 2. Hero Section */}
          <Hero
            onOpenTrialModal={() => handleOpenTrial('free-trial')}
            onOpenDownloadModal={() => navigate('download')}
          />

          {/* 3. Quick Trust Strip */}
          <TrustStrip />

          {/* 4. Features Section (6-Card Bento Grid) */}
          <Features />

          {/* 5. Product Showcase (Tabbed: Invoices | Inventory | Records) */}
          <ProductShowcase />

          {/* 6. How It Works (Connected 3-Step Timeline) */}
          <HowItWorks />

          {/* 7. Security Section (Compact Dark Navy Band) */}
          <SecuritySection />

          {/* 8. Pricing Section (Clean Pricing Cards + Feature Chips) */}
          <PricingSection onSelectPlan={(planId) => handleOpenTrial(planId)} />

          {/* 9. FAQ Section (Accordion) */}
          <FaqSection />

          {/* 10. Final CTA (Dark Navy Block) */}
          <FinalCta
            onOpenTrialModal={() => handleOpenTrial('free-trial')}
            onOpenDownloadModal={() => navigate('download')}
          />
        </main>
      )}

      {/* Shared Footer (4 Columns + Copyright) */}
      <Footer
        onOpenDownloadModal={() => navigate('download')}
        onOpenPrivacyModal={() => handleOpenLegal('privacy')}
        onOpenTermsModal={() => handleOpenLegal('terms')}
        onNavigate={navigate}
      />

      {/* Interactive Modals */}
      <DownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
        onOpenTrial={() => handleOpenTrial('free-trial')}
      />

      <TrialModal
        isOpen={trialModalOpen}
        selectedPlanId={selectedPlanId}
        onClose={() => setTrialModalOpen(false)}
      />

      <LegalModal
        isOpen={legalModalState.isOpen}
        type={legalModalState.type}
        onClose={() => setLegalModalState((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
