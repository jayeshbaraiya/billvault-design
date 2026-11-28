import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AppPage, NAV_LINKS, NavLinkItem } from '../config/navigation';

export interface HeaderProps {
  currentPage?: AppPage;
  onNavigate?: (page: AppPage, hash?: string) => void;
  onOpenTrialModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage = 'home',
  onNavigate,
  onOpenTrialModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Subtle shadow only after the page is scrolled
  useEffect(() => {
    const handleScrollState = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScrollState, { passive: true });
    handleScrollState();
    return () => window.removeEventListener('scroll', handleScrollState);
  }, []);

  // Scrollspy for Home page sections
  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveSection('');
      return;
    }

    const handleScrollSpy = () => {
      const scrollPos = window.scrollY;

      // At the very top (above first section), no link is active
      if (scrollPos < 180) {
        setActiveSection('');
        return;
      }

      // Check sections from bottom up
      const sectionIds = ['features', 'how-it-works', 'pricing', 'security', 'faq'];
      const offsetThreshold = scrollPos + 120; // 72px header + 48px lead buffer

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= offsetThreshold) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }

      setActiveSection('');
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [currentPage]);

  // Lock body scroll when mobile menu is open & close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        buttonRef.current?.focus();
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        mobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  // Determine active state per link strictly based on specification
  const isLinkActive = (link: NavLinkItem): boolean => {
    if (currentPage === 'download') {
      return link.id === 'download';
    }
    if (currentPage === 'contact') {
      return link.id === 'contact';
    }
    if (currentPage === 'privacy-policy' || currentPage === 'terms') {
      return false; // No link active on legal pages
    }
    if (currentPage === 'home') {
      if (link.type === 'section' && link.sectionId) {
        return activeSection === link.sectionId;
      }
      return false;
    }
    return false;
  };

  // Centralized navigation handler
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: NavLinkItem
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (link.type === 'page' && link.page) {
      if (onNavigate) {
        onNavigate(link.page);
      }
    } else if (link.type === 'section') {
      if (currentPage === 'home') {
        const el = document.querySelector(link.target);
        if (el) {
          // Scroll with header offset: 72px desktop / 64px mobile + 16px extra = 88px
          const navOffset = 88;
          const pos = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({
            top: pos - navOffset,
            behavior: 'smooth',
          });
          try {
            window.history.pushState({}, '', link.target);
          } catch {}
        }
      } else {
        // From another page, navigate to Home and then scroll to that section
        if (onNavigate) {
          onNavigate('home', link.target);
        }
      }
    }
  };

  // Logo click always navigates to Home top
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (currentPage === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      try {
        window.history.pushState({}, '', '/');
      } catch {}
    } else {
      if (onNavigate) {
        onNavigate('home');
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b transition-all duration-200 no-print ${
        scrolled ? 'border-[#E2E8F0] shadow-xs' : 'border-[#E2E8F0]'
      }`}
    >
      <div className="container-custom h-16 min-[1100px]:h-[72px] flex items-center justify-between">
        {/* Logo + Billvault wordmark always links to Home page top */}
        <a
          href="/"
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 text-[#0F172A] no-underline group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg py-1 px-1.5 -ml-1.5 transition-transform active:scale-[0.98]"
          aria-label="Billvault - Home"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#2563EB] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="3" />
              <path d="M7 8h10" />
              <path d="M7 12h10" />
              <path d="M7 16h6" />
              <circle cx="16.5" cy="16.5" r="1.5" fill="currentColor" />
            </svg>
          </span>
          <span className="font-bold text-xl tracking-tight text-[#0F172A]">
            Billvault
          </span>
        </a>

        {/* Desktop Navigation (1100px and above) */}
        <nav
          className="hidden min-[1100px]:flex items-center gap-1.5"
          aria-label="Main"
        >
          <ul className="flex items-center gap-1 list-none p-0 m-0">
            {NAV_LINKS.map((link) => {
              const active = isLinkActive(link);
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    aria-current={
                      active ? (link.type === 'page' ? 'page' : 'true') : undefined
                    }
                    className={`px-3 py-2 text-[15px] font-medium rounded-lg whitespace-nowrap transition-colors duration-150 inline-flex items-center min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      active
                        ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                        : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#EFF6FF]/60'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Primary CTA Button (1100px and above) */}
        <div className="hidden min-[1100px]:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenTrialModal}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-all duration-150 min-h-[44px] shadow-sm hover:shadow active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap"
          >
            <span>Start Free Trial</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile / Tablet Hamburger Button (1099px and below) */}
        <div className="flex min-[1100px]:hidden items-center">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg text-[#0F172A] hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-16 min-[1100px]:top-[72px] bg-slate-900/30 backdrop-blur-xs z-40 transition-opacity duration-200 motion-reduce:transition-none"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile & Tablet Full-Width Slide-Down Panel */}
      {mobileMenuOpen && (
        <div
          ref={menuRef}
          id="mobile-navigation-panel"
          className="min-[1100px]:hidden absolute top-full left-0 right-0 w-full bg-white border-b border-[#E2E8F0] shadow-xl z-50 px-5 pt-3 pb-6 transition-all duration-200 ease-out motion-reduce:transition-none"
        >
          <nav aria-label="Mobile Main" className="w-full">
            <ul className="flex flex-col divide-y divide-slate-100 list-none p-0 m-0">
              {NAV_LINKS.map((link) => {
                const active = isLinkActive(link);
                return (
                  <li key={link.id} className="py-0.5">
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      aria-current={
                        active ? (link.type === 'page' ? 'page' : 'true') : undefined
                      }
                      className={`flex items-center justify-between px-3.5 py-3 text-[17px] font-medium rounded-lg min-h-[48px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        active
                          ? 'bg-[#EFF6FF] text-[#2563EB] font-semibold'
                          : 'text-[#0F172A] hover:bg-[#EFF6FF]/60'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-40" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Full-width "Start Free Trial" button at bottom */}
          <div className="mt-4 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-sm min-h-[48px] cursor-pointer transition-colors active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
