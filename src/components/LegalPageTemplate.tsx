import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
  Scale,
  User,
  Mail,
  MapPin,
  ArrowUp,
  ChevronDown,
  Info,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { LegalDocument } from '../data/billvaultData';

interface LegalPageTemplateProps {
  document: LegalDocument;
  onNavigateHome: (hash?: string) => void;
  onOpenContact?: () => void;
}

export const LegalPageTemplate: React.FC<LegalPageTemplateProps> = ({
  document: doc,
  onNavigateHome,
  onOpenContact,
}) => {
  const [activeSectionId, setActiveSectionId] = useState<string>(doc.sections[0]?.id || '');
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // SEO Updates
  useEffect(() => {
    const originalTitle = window.document.title;
    const metaDescription = window.document.querySelector('meta[name="description"]');
    const ogTitle = window.document.querySelector('meta[property="og:title"]');
    const ogDescription = window.document.querySelector('meta[property="og:description"]');
    const ogUrl = window.document.querySelector('meta[property="og:url"]');
    const twitterTitle = window.document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = window.document.querySelector('meta[name="twitter:description"]');

    window.document.title = doc.seoTitle;

    if (metaDescription) metaDescription.setAttribute('content', doc.seoDescription);
    if (ogTitle) ogTitle.setAttribute('content', doc.seoTitle);
    if (ogDescription) ogDescription.setAttribute('content', doc.seoDescription);
    if (twitterTitle) twitterTitle.setAttribute('content', doc.seoTitle);
    if (twitterDescription) twitterDescription.setAttribute('content', doc.seoDescription);

    let canonical = window.document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = window.document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      window.document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', window.location.origin + (doc.canonicalPath || '/privacy-policy'));

    return () => {
      window.document.title = originalTitle;
      const homeDescription =
        'Billvault is desktop billing software for Indian businesses to manage invoices, customers, products, inventory, payments and sales returns.';
      if (metaDescription) metaDescription.setAttribute('content', homeDescription);
      if (ogTitle) ogTitle.setAttribute('content', originalTitle);
      if (ogDescription) ogDescription.setAttribute('content', homeDescription);
      if (twitterTitle) twitterTitle.setAttribute('content', originalTitle);
      if (twitterDescription) twitterDescription.setAttribute('content', homeDescription);
      if (canonical) canonical.setAttribute('href', window.location.origin + '/');
    };
  }, [doc]);

  // ScrollSpy for Active Table of Contents & Back to Top button
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top button
      if (window.scrollY > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }

      // ScrollSpy section detection
      const scrollPosition = window.scrollY + 130;
      for (let i = doc.sections.length - 1; i >= 0; i--) {
        const sectionEl = window.document.getElementById(doc.sections[i].id);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSectionId(doc.sections[i].id);
          return;
        }
      }
      if (doc.sections[0]) {
        setActiveSectionId(doc.sections[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [doc.sections]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileTocOpen(false);
    const target = window.document.getElementById(sectionId);
    if (target) {
      const navOffset = 88;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth',
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex-1 bg-white">
      {/* 2. Page Header Band (Soft #F8FAFC background with bottom border) */}
      <header className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-[#64748B]">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                >
                  Home
                </a>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="font-semibold text-[#0F172A]" aria-current="page">
                {doc.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {/* Heading and Pill Badge */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-h1 text-[#0F172A] tracking-tight mb-2">
                {doc.title}
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] max-w-2xl leading-relaxed">
                {doc.subtitle}
              </p>
            </div>

            {/* Effective Date Badge */}
            <div className="shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-semibold text-[#2563EB]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                Effective: {doc.effectiveDate}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Main Content Area */}
      <div className="container-custom py-12 sm:py-16">
        {/* Tablet & Mobile: Collapsible "On this page" Card */}
        <div className="block lg:hidden mb-10 no-print">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden shadow-2xs">
            <button
              type="button"
              onClick={() => setMobileTocOpen(!mobileTocOpen)}
              className="w-full flex items-center justify-between p-4 text-left font-bold text-sm text-[#0F172A] min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              aria-expanded={mobileTocOpen}
              aria-controls="mobile-toc-list"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                <span>On this page ({doc.sections.length} sections)</span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                  mobileTocOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {mobileTocOpen && (
              <div id="mobile-toc-list" className="p-4 pt-1 border-t border-slate-200/70">
                <nav aria-label="Table of contents">
                  <ol className="space-y-1 text-xs">
                    {doc.sections.map((section) => {
                      const isActive = activeSectionId === section.id;
                      return (
                        <li key={section.id}>
                          <a
                            href={`#${section.id}`}
                            onClick={(e) => scrollToSection(e, section.id)}
                            className={`flex items-center gap-2 py-2 px-2.5 rounded-lg transition-colors min-h-[40px] ${
                              isActive
                                ? 'bg-blue-50 text-[#2563EB] font-bold'
                                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100/60'
                            }`}
                          >
                            <span className="font-mono text-[11px] opacity-70">
                              {section.number}
                            </span>
                            <span className="truncate">{section.title}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </nav>
              </div>
            )}
          </div>
        </div>

        {/* Desktop 2-Column Layout */}
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start justify-center">
          {/* Left Column (260px Sticky "On this page" TOC) */}
          <aside
            className="hidden lg:block w-[260px] shrink-0 sticky top-28 no-print"
            aria-label="Table of contents"
          >
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-2xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-3 pb-2 border-b border-slate-200/60">
                On this page
              </h2>
              <ol className="space-y-1">
                {doc.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => scrollToSection(e, section.id)}
                        className={`group flex items-start gap-2.5 py-2 px-2.5 rounded-md text-xs transition-all border-l-2 ${
                          isActive
                            ? 'border-[#2563EB] bg-blue-50/80 text-[#2563EB] font-bold'
                            : 'border-transparent text-[#64748B] hover:text-[#0F172A] hover:bg-slate-100/70'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? 'text-[#2563EB]' : 'text-slate-400'
                          }`}
                        >
                          {section.number}
                        </span>
                        <span className="leading-snug">{section.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </aside>

          {/* Right Column (Content Area, max-w-720px) */}
          <article className="w-full max-w-[720px] flex-1 min-w-0">
            <div className="space-y-10 sm:space-y-12">
              {doc.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-[100px] relative pb-10 sm:pb-12 border-b border-[#E2E8F0] last:border-b-0 last:pb-0"
                >
                  {/* Section Heading with Number Badge */}
                  <div className="flex items-start gap-3 mb-4">
                    <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-50 text-[#2563EB] font-bold text-xs shrink-0 border border-blue-100/80 mt-0.5">
                      {section.number}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                      {section.title}
                    </h2>
                  </div>

                  {/* Optional Introduction */}
                  {section.introduction && (
                    <p className="text-[16px] sm:text-[17px] text-slate-700 leading-[1.75] mb-4">
                      {section.introduction}
                    </p>
                  )}

                  {/* Bullet Points with custom blue dots / icons */}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-3.5 my-5">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3 text-[16px] sm:text-[17px] text-slate-700 leading-[1.75]">
                          <span className="w-2 h-2 rounded-full bg-[#2563EB] shrink-0 mt-2.5" />
                          <div className="min-w-0">
                            {bullet.label && (
                              <strong className="text-[#0F172A] font-bold mr-1">
                                {bullet.label}
                              </strong>
                            )}
                            <span>{bullet.text}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Section Paragraphs or Callout Box */}
                  {section.calloutStyle ? (
                    <div
                      className={`my-5 rounded-xl border p-4 sm:p-5 flex items-start gap-3.5 shadow-2xs ${
                        section.calloutStyle === 'amber'
                          ? 'border-amber-200/90 bg-amber-50/70 text-amber-950'
                          : 'border-blue-200/90 bg-blue-50/70 text-slate-800'
                      }`}
                    >
                      <div
                        className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 mt-0.5 ${
                          section.calloutStyle === 'amber'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-blue-100 text-[#2563EB]'
                        }`}
                      >
                        {section.calloutIcon === 'shield' ? (
                          <ShieldAlert className="w-4 h-4" />
                        ) : section.calloutIcon === 'scale' ? (
                          <Scale className="w-4 h-4" />
                        ) : (
                          <Info className="w-4 h-4" />
                        )}
                      </div>
                      <div className="space-y-2 text-[16px] sm:text-[17px] leading-[1.75] font-normal min-w-0">
                        {section.paragraphs?.map((para, pIdx) => (
                          <p key={pIdx} className="overflow-wrap-anywhere">
                            {para}
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : (
                    section.paragraphs && (
                      <div className="space-y-4 text-[16px] sm:text-[17px] text-slate-700 leading-[1.75]">
                        {section.paragraphs.map((para, pIdx) => (
                          <p key={pIdx} className="overflow-wrap-anywhere">
                            {para}
                          </p>
                        ))}
                      </div>
                    )
                  )}

                  {/* Optional Standalone Callout Box (e.g. Privacy Policy Section 3) */}
                  {section.calloutBox && (
                    <div className="mt-5 rounded-xl border border-blue-200/90 bg-blue-50/50 p-4 sm:p-5 flex items-start gap-3.5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-[#2563EB] shrink-0 mt-0.5">
                        <Info className="w-4 h-4" />
                      </div>
                      <p className="text-sm text-slate-800 font-medium leading-relaxed">
                        {section.calloutBox}
                      </p>
                    </div>
                  )}

                  {/* Contact Cards (Section 8 for Terms, Section 7 for Privacy) */}
                  {section.contact && (
                    <div className="mt-8 space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Owner Card */}
                        <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                          <div className="flex items-center gap-2 text-slate-400 mb-1.5 text-xs font-semibold uppercase tracking-wider">
                            <User className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>Owner</span>
                          </div>
                          <div className="text-sm font-bold text-[#0F172A] truncate">
                            {section.contact.owner}
                          </div>
                        </div>

                        {/* Email Card */}
                        <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                          <div className="flex items-center gap-2 text-slate-400 mb-1.5 text-xs font-semibold uppercase tracking-wider">
                            <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>Email</span>
                          </div>
                          <a
                            href={`mailto:${section.contact.email}`}
                            className="text-sm font-semibold text-[#2563EB] hover:underline break-all block"
                          >
                            {section.contact.email}
                          </a>
                        </div>

                        {/* Location Card */}
                        <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
                          <div className="flex items-center gap-2 text-slate-400 mb-1.5 text-xs font-semibold uppercase tracking-wider">
                            <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>Location</span>
                          </div>
                          <div className="text-sm font-semibold text-slate-800">
                            {section.contact.location}
                          </div>
                        </div>
                      </div>

                      {/* Secondary Contact Us Button */}
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (onOpenContact) {
                              onOpenContact();
                            } else {
                              onNavigateHome('#contact');
                            }
                          }}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#CBD5E1] rounded-lg transition-colors min-h-[44px] shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] cursor-pointer"
                        >
                          <span>Contact us</span>
                          <ArrowRight className="w-4 h-4 text-[#2563EB]" />
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>

      {/* 4. Floating "Back to top" Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="back-to-top fixed bottom-6 right-6 z-40 flex items-center justify-center w-11 h-11 rounded-full bg-[#0F172A] text-white shadow-lg hover:bg-slate-800 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 no-print"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};
