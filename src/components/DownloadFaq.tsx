import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { DOWNLOAD_FAQS } from '../data/billvaultData';

export const DownloadFaq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="section-padding bg-slate-50/60 border-t border-[#E2E8F0] scroll-mt-[88px]">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            Download & Setup FAQ
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-3">
            Questions about installation.
          </h2>
          <p className="text-base text-[#64748B]">
            Clear answers on Windows compatibility, security prompts, database setup, and updates.
          </p>
        </div>

        {/* Clean Accordion List */}
        <div className="max-w-3xl flex flex-col gap-3">
          {DOWNLOAD_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const contentId = `download-faq-content-${idx}`;
            const buttonId = `download-faq-button-${idx}`;

            return (
              <div
                key={faq.question}
                className={`rounded-xl border transition-colors duration-150 overflow-hidden ${
                  isOpen ? 'border-blue-200 bg-white shadow-xs' : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-[#0F172A] gap-4 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 transition-colors ${
                        isOpen ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={contentId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-sm text-[#64748B] leading-relaxed border-t border-slate-100"
                  >
                    <p className="pt-2">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
