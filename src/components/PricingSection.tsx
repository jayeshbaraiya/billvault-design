import React from 'react';
import { Check, X, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { PRICING_PLANS, COMMON_PRICING_FEATURES, PRICING_NOTES } from '../data/billvaultData';

interface PricingSectionProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="section-padding bg-slate-50/50 scroll-mt-[88px]">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            Pricing Plans
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-3">
            Choose the licence that fits your business.
          </h2>
          <p className="text-base text-[#64748B]">
            Transparent pricing with no hidden charges. Every licence gives you full desktop access with zero invoice limits.
          </p>
        </div>

        {/* Feature-chip row above as a small checklist */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {COMMON_PRICING_FEATURES.map((feature) => (
            <div
              key={feature}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A] shadow-2xs"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* Pricing Cards Grid: stacks on mobile, 5 cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isHighlighted = !!plan.highlighted;

            return (
              <div
                key={plan.id}
                id={plan.id}
                className={`relative rounded-xl bg-white p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 ${
                  isHighlighted
                    ? 'border-2 border-[#2563EB] shadow-lg ring-1 ring-blue-500/20 lg:-translate-y-1'
                    : 'border border-[#E2E8F0] shadow-xs hover:shadow-md hover:border-slate-300'
                }`}
              >
                {/* Most Popular Badge */}
                {isHighlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[11px] font-bold text-white bg-[#2563EB] shadow-sm uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" /> Most popular
                    </span>
                  </div>
                )}

                <div>
                  {/* Period tag */}
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block mb-1">
                    {plan.period}
                  </span>

                  {/* Plan Name */}
                  <h3 className="text-lg font-bold text-[#0F172A] tracking-tight mb-3">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
                      {plan.price}
                    </span>
                    {plan.originalPrice && (
                      <span className="text-sm text-slate-400 line-through">
                        {plan.originalPrice}
                      </span>
                    )}
                  </div>

                  {/* Duration */}
                  <div className="text-xs font-medium text-[#2563EB] mb-5 pb-4 border-b border-slate-100">
                    Validity: {plan.duration}
                  </div>

                  {/* Features List for this Plan */}
                  <ul className="space-y-2.5 text-xs text-slate-700 mb-6">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                      <span>Full Desktop Software</span>
                    </li>
                    <li className="flex items-center gap-2">
                      {plan.cloudBackup ? (
                        <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      )}
                      <span className={plan.cloudBackup ? 'font-medium text-slate-800' : 'text-slate-400'}>
                        {plan.cloudBackup ? 'Cloud Backup Included' : 'No Cloud Backup'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      {plan.prioritySupport ? (
                        <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                      ) : (
                        <X className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                      )}
                      <span className={plan.prioritySupport ? 'font-medium text-slate-800' : 'text-slate-400'}>
                        {plan.prioritySupport ? 'Priority Support' : 'Standard Support'}
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 flex items-center justify-center text-slate-400 text-[10px]">
                        •
                      </span>
                      <span className="text-slate-600">
                        {plan.updates === '—' ? 'Standard updates' : plan.updates}
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Card CTA */}
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg text-xs font-bold transition-all min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isHighlighted
                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-xs'
                        : 'bg-white hover:bg-slate-50 text-[#0F172A] border border-[#CBD5E1]'
                    }`}
                  >
                    <span>{plan.price === '₹0' ? 'Start Free Trial' : `Get ${plan.name}`}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Notes / Terms */}
        <div className="mt-12 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#64748B]">
            {PRICING_NOTES.map((note) => (
              <div key={note} className="flex items-start gap-2">
                <span className="text-[#2563EB] font-bold">•</span>
                <span>{note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
