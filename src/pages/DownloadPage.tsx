import React, { useEffect } from 'react';
import { DownloadHero } from '../components/DownloadHero';
import { DownloadQuickFacts } from '../components/DownloadQuickFacts';
import { DownloadSteps } from '../components/DownloadSteps';
import { DownloadRequirements } from '../components/DownloadRequirements';
import { DownloadSmartScreenCallout } from '../components/DownloadSmartScreenCallout';
import { DownloadTrialInfo } from '../components/DownloadTrialInfo';
import { DownloadFaq } from '../components/DownloadFaq';
import { DownloadFinalCta } from '../components/DownloadFinalCta';

interface DownloadPageProps {
  onOpenDownloadModal: () => void;
  onOpenTrialModal: () => void;
  onNavigateHome: (hash?: string) => void;
}

export const DownloadPage: React.FC<DownloadPageProps> = ({
  onOpenDownloadModal,
  onOpenTrialModal,
  onNavigateHome,
}) => {
  // Update page title, meta description, and social graph tags dynamically for SEO
  useEffect(() => {
    const originalTitle = document.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    const downloadTitle = 'Download Billvault for Windows | Billing Software for Indian Businesses';
    const downloadDescription =
      'Download Billvault, Windows desktop billing software for GST and non-GST invoices, inventory and payments. Start your 15-day free trial.';

    document.title = downloadTitle;

    if (metaDescription) metaDescription.setAttribute('content', downloadDescription);
    if (ogTitle) ogTitle.setAttribute('content', downloadTitle);
    if (ogDescription) ogDescription.setAttribute('content', downloadDescription);
    if (twitterTitle) twitterTitle.setAttribute('content', downloadTitle);
    if (twitterDescription) twitterDescription.setAttribute('content', downloadDescription);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + '/download');

    return () => {
      document.title = originalTitle;
      const homeDescription =
        'Billvault is desktop billing software for Indian businesses to manage invoices, customers, products, inventory, payments and sales returns.';
      if (metaDescription) metaDescription.setAttribute('content', homeDescription);
      if (ogTitle) ogTitle.setAttribute('content', originalTitle);
      if (ogDescription) ogDescription.setAttribute('content', homeDescription);
      if (twitterTitle) twitterTitle.setAttribute('content', originalTitle);
      if (twitterDescription) twitterDescription.setAttribute('content', homeDescription);
      if (canonical) canonical.setAttribute('href', window.location.origin + '/');
    };
  }, []);

  return (
    <main className="flex-1">
      {/* 2. Compact Hero */}
      <DownloadHero
        onDownloadClick={onOpenDownloadModal}
        onOpenTrial={() => onOpenTrialModal()}
      />

      {/* 3. Quick Facts Strip */}
      <DownloadQuickFacts />

      {/* 4. Install in 3 Steps */}
      <DownloadSteps />

      {/* 5. System Requirements (Minimum & Recommended) */}
      <DownloadRequirements />

      {/* 6. Helpful Callout: SmartScreen / Antivirus */}
      <DownloadSmartScreenCallout />

      {/* 7. Trial and Licence */}
      <DownloadTrialInfo onViewPricing={() => onNavigateHome('#pricing')} />

      {/* 8. Download FAQ */}
      <DownloadFaq />

      {/* 9. Final CTA Block */}
      <DownloadFinalCta onDownloadClick={onOpenDownloadModal} />
    </main>
  );
};
