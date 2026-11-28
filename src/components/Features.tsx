import React from 'react';
import { FileText, Users, Boxes, CreditCard, RotateCcw, Database } from 'lucide-react';

export const Features: React.FC = () => {
  const cards = [
    {
      title: 'Unlimited GST / Non-GST Invoices',
      description: 'Create compliant GST or plain bills with automatic tax calculations, discounts, and instant print or PDF export.',
      icon: FileText,
      badge: 'Billing',
    },
    {
      title: 'Customer Management',
      description: 'Maintain customer profiles with billing and shipping addresses, GSTIN numbers, contact details, and invoice history.',
      icon: Users,
      badge: 'CRM',
    },
    {
      title: 'Product and Inventory',
      description: 'Organize items with categories, brands, HSN codes, unit measures, and proactive low-stock alert thresholds.',
      icon: Boxes,
      badge: 'Stock',
    },
    {
      title: 'Purchases and Payments',
      description: 'Record purchase entries with supplier details and track payments across cash, bank, or cheque accounts.',
      icon: CreditCard,
      badge: 'Ledger',
    },
    {
      title: 'Sales Returns and Rojmel',
      description: 'Manage customer return settlements with auto stock updates and maintain a balanced daily cashbook.',
      icon: RotateCcw,
      badge: 'Rojmel',
    },
    {
      title: 'Backup and Restore',
      description: 'Safeguard your data with one-click local database restore points and automated email backups.',
      icon: Database,
      badge: 'Security',
    },
  ];

  return (
    <section id="features" className="section-padding scroll-mt-[88px]">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            Features
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-4">
            Everything your business needs to bill efficiently.
          </h2>
          <p className="text-base text-[#64748B] leading-relaxed">
            Replace complex spreadsheets and disjointed tools with a unified desktop system built specifically for Indian traders and merchants.
          </p>
        </div>

        {/* 6-Card Grid: 3 cols desktop, 2 tablet, 1 mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-7 shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-blue-50 text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors duration-200 border border-blue-100/80">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#64748B] bg-slate-100 px-2.5 py-1 rounded-full">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2.5 tracking-tight group-hover:text-[#2563EB] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-semibold text-[#2563EB] opacity-90 group-hover:opacity-100">
                  <span>Included in all licences</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
