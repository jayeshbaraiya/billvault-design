import React from 'react';
import { Download, Laptop, CheckCircle } from 'lucide-react';
import { DOWNLOAD_STEPS } from '../data/billvaultData';

export const DownloadSteps: React.FC = () => {
  const stepIcons = [Download, Laptop, CheckCircle];

  return (
    <section className="section-padding scroll-mt-[88px] bg-slate-50/50">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 px-5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            Installation Guide
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-3">
            Install in 3 simple steps.
          </h2>
          <p className="text-base text-[#64748B]">
            Get Billvault up and running on your Windows computer in less than five minutes.
          </p>
        </div>

        {/* Connected Timeline: Horizontal on Desktop, Vertical on Mobile */}
        <div className="relative">
          {/* Horizontal line on desktop */}
          <div
            className="hidden md:block absolute top-7 left-12 right-12 h-0.5 bg-slate-200 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 relative z-10">
            {DOWNLOAD_STEPS.map((item, idx) => {
              const StepIcon = stepIcons[idx] || Download;
              return (
                <div
                  key={item.step}
                  className="flex flex-col items-start md:items-center text-left md:text-center p-6 rounded-xl bg-white border border-[#E2E8F0] shadow-xs md:shadow-none transition-all hover:shadow-sm"
                >
                  {/* Step Node */}
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-[#2563EB] text-[#2563EB] font-bold text-lg mb-5 shadow-sm">
                    <span>{item.step}</span>
                  </div>

                  {/* Title & Icon */}
                  <div className="inline-flex items-center gap-2 mb-2">
                    <StepIcon className="w-4 h-4 text-[#2563EB]" />
                    <h3 className="text-lg font-bold text-[#0F172A] tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-[#64748B] leading-relaxed max-w-xs">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
