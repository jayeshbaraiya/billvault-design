import React from 'react';
import { ShieldCheck, Check, ArrowRight } from 'lucide-react';

interface DownloadTrialInfoProps {
  onViewPricing: () => void;
}

export const DownloadTrialInfo: React.FC<DownloadTrialInfoProps> = ({ onViewPricing }) => {
  return (
    <section className="section-padding bg-white border-t border-[#E2E8F0]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto rounded-2xl border border-[#E2E8F0] p-6 sm:p-10 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold mb-3 border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Full-Featured 15-Day Trial</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-2">
              Every download includes a 15-day free trial.
            </h3>

            <p className="text-sm text-[#64748B] leading-relaxed mb-4">
              Test unlimited GST & Non-GST billing, stock ledgers, and daily Rojmel cashbook with your actual business data. No credit card required.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                No automatic renewals
              </span>
              <span className="text-slate-300">·</span>
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                All data stays offline
              </span>
            </div>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={onViewPricing}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#CBD5E1] rounded-lg transition-colors min-h-[44px] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <span>View Pricing Plans</span>
              <ArrowRight className="w-4 h-4 text-[#2563EB]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
