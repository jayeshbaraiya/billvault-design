import React from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/billvaultData';

interface DownloadFinalCtaProps {
  onDownloadClick: () => void;
}

export const DownloadFinalCta: React.FC<DownloadFinalCtaProps> = ({ onDownloadClick }) => {
  return (
    <section className="section-padding bg-slate-50">
      <div className="container-custom">
        <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl bg-[#0F172A] text-white px-6 py-12 sm:px-12 sm:py-16 lg:px-20 lg:py-20 shadow-xl">
          {/* Subtle radial glow */}
          <div
            className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl -z-0"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 block">
              Billvault Desktop
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-4">
              Ready to install Billvault?
            </h2>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
              Download the installer now to manage your invoicing, inventory, and cashbook with ease, or contact our support team for setup assistance.
            </p>

            {/* Two buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-all min-h-[44px] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                {/* Windows 4-square icon */}
                <svg
                  className="w-4 h-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.8" />
                </svg>
                <span>Download for Windows</span>
              </button>

              <a
                href={`mailto:${CONTACT_DETAILS.email}?subject=Billvault%20Installation%20Support%20Request`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-medium text-slate-100 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 rounded-lg transition-colors min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F172A]"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Support</span>
              </a>
            </div>

            {/* Trust note */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Full features enabled during 15-day trial</span>
              <span className="text-slate-600">·</span>
              <span>No credit card required</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
