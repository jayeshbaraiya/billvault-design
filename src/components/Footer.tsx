import React from 'react';
import { Mail, Phone, MapPin, User, Building } from 'lucide-react';
import { AppPage, NAV_LINKS } from '../config/navigation';
import { CONTACT_DETAILS } from '../data/billvaultData';

interface FooterProps {
  onOpenDownloadModal: () => void;
  onOpenPrivacyModal: () => void;
  onOpenTermsModal: () => void;
  onNavigate?: (page: AppPage, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDownloadModal,
  onOpenPrivacyModal,
  onOpenTermsModal,
  onNavigate,
}) => {
  return (
    <footer id="contact" className="border-t border-[#E2E8F0] bg-white pt-16 pb-12 scroll-mt-[88px]">
      <div className="container-custom">
        {/* 4 balanced columns: 1 mobile, 2 tablet, 4 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8 lg:gap-10 mb-12">
          {/* Column 1: Brand & Single Clear Tagline */}
          <div className="flex flex-col items-start">
            <div className="flex items-center gap-2.5 mb-3.5">
              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#2563EB] text-white shadow-sm">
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
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Windows desktop billing software for Indian businesses.
            </p>
          </div>

          {/* Column 2: Navigation (Single Source of Truth from NAV_LINKS) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      if (link.type === 'page' && link.page) {
                        if (onNavigate) onNavigate(link.page);
                      } else if (link.type === 'section') {
                        if (onNavigate) onNavigate('home', link.target);
                        else {
                          const el = document.querySelector(link.target);
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }
                      }
                    }}
                    className="hover:text-[#2563EB] transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2.5 mt-2.5 border-t border-slate-100 flex items-center gap-3 text-xs text-[#64748B]">
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigate) onNavigate('privacy-policy');
                    else onOpenPrivacyModal();
                  }}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigate) onNavigate('terms');
                    else onOpenTermsModal();
                  }}
                  className="hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  Terms
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Business Information (clean, balanced styling) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4">
              Business
            </h3>
            <ul className="space-y-3 text-sm text-[#475569]">
              <li className="flex items-center gap-2.5">
                <Building className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>
                  <strong className="font-medium text-[#0F172A]">Business:</strong>{' '}
                  {CONTACT_DETAILS.business}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <User className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>
                  <strong className="font-medium text-[#0F172A]">Owner:</strong>{' '}
                  {CONTACT_DETAILS.owner}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span className="leading-snug">
                  {CONTACT_DETAILS.location}
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact (No stray arrow, safe wrapping at @) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#475569]">
              <li>
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="flex items-start gap-2.5 group hover:text-[#2563EB] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-snug">
                    <span className="inline-block">jayeshkumarbaraiya247</span>
                    <span className="inline-block">@gmail.com</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 group hover:text-[#2563EB] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span className="font-medium text-sm">
                    {CONTACT_DETAILS.phone}
                  </span>
                </a>
              </li>
              <li className="pt-1 text-xs text-[#475569] leading-relaxed">
                Responses typically sent within 2 working days.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row with clean copyright (no redundant badges) */}
        <div className="pt-8 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>© 2026 Billvault, Bhavnagar, Gujarat, India. Owner: Jayeshkumar Baraiya.</p>
        </div>
      </div>
    </footer>
  );
};

