import React from 'react';
import { HOW_IT_WORKS_STEPS } from '../data/billvaultData';
import { Download, Building2, Receipt } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const stepIcons = [Download, Building2, Receipt];

  return (
    <section id="how-it-works" className="section-padding scroll-mt-[88px]">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            How It Works
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-4">
            Get up and running in three simple steps.
          </h2>
          <p className="text-base text-[#64748B]">
            No cloud configuration or IT specialist needed. Download the setup file and start generating invoices immediately.
          </p>
        </div>

        {/* Connected Timeline: Horizontal on Desktop, Vertical on Mobile */}
        <div className="relative">
          {/* Horizontal connecting line for Desktop (hidden on mobile) */}
          <div
            className="hidden md:block absolute top-7 left-12 right-12 h-0.5 bg-slate-200 -z-0"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-6 relative z-10">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const StepIcon = stepIcons[idx] || Receipt;
              return (
                <div
                  key={item.step}
                  className="flex flex-col items-start md:items-center text-left md:text-center p-6 rounded-xl bg-white border border-[#E2E8F0] md:border-none shadow-xs md:shadow-none"
                >
                  {/* Step Node */}
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-[#2563EB] text-[#2563EB] font-bold text-lg mb-5 shadow-sm group-hover:scale-105 transition-transform">
                    <span>{item.step}</span>
                  </div>

                  {/* Icon & Title */}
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
