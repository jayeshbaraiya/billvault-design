import React from 'react';
import { Check, ExternalLink, Database, Server } from 'lucide-react';
import { SYSTEM_REQUIREMENTS, MONGODB_RESOURCES } from '../data/billvaultData';

export const DownloadRequirements: React.FC = () => {
  return (
    <section className="section-padding scroll-mt-[88px] bg-white border-t border-[#E2E8F0]">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            System Requirements
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-3">
            Hardware and software checklist.
          </h2>
          <p className="text-base text-[#64748B]">
            Ensure your computer meets these technical requirements before launching the installer.
          </p>
        </div>

        {/* Two Clean Cards: Minimum and Recommended */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-10">
          {/* Card 1: Minimum */}
          <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/50 p-6 sm:p-8 flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  Baseline Setup
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200/80 text-slate-700">
                  {SYSTEM_REQUIREMENTS.minimum.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-4">
                {SYSTEM_REQUIREMENTS.minimum.title}
              </h3>

              <ul className="space-y-3 text-sm text-[#0F172A]">
                {SYSTEM_REQUIREMENTS.minimum.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 text-xs text-[#64748B]">
              Suitable for small shops and moderate daily billing.
            </div>
          </div>

          {/* Card 2: Recommended */}
          <div className="rounded-xl border-2 border-blue-200 bg-white p-6 sm:p-8 flex flex-col justify-between shadow-sm relative">
            <div className="absolute -top-3 right-6">
              <span className="px-3 py-0.5 rounded-full bg-[#2563EB] text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                Recommended
              </span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  High Volume
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#2563EB] border border-blue-200">
                  {SYSTEM_REQUIREMENTS.recommended.badge}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-4">
                {SYSTEM_REQUIREMENTS.recommended.title}
              </h3>

              <ul className="space-y-3 text-sm text-[#0F172A]">
                {SYSTEM_REQUIREMENTS.recommended.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-slate-800 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-[#64748B]">
              Recommended for retail stores, wholesalers, and multi-user environments.
            </div>
          </div>
        </div>

        {/* Database Dependencies info bar (from existing site) */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-blue-100 mt-0.5">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">
                Local Database Storage (MongoDB)
              </h4>
              <p className="text-xs text-[#64748B] mt-0.5">
                Billvault uses MongoDB Community Server for private local PC data storage. If not installed, get it from the official site.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
            <a
              href={MONGODB_RESOURCES.communityDownload}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white border border-[#CBD5E1] hover:bg-slate-50 rounded-lg transition-colors min-h-[44px]"
            >
              <span>Download MongoDB</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
            <a
              href={MONGODB_RESOURCES.communityGuide}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors min-h-[44px]"
            >
              <span>Setup Guide</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
