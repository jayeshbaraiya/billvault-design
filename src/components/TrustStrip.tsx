import React from 'react';
import { FileText, Monitor, Boxes, ShieldCheck } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const items = [
    {
      title: 'GST and Non-GST billing',
      subtitle: 'Tax invoices & cash bills',
      icon: FileText,
    },
    {
      title: 'Works offline on Windows',
      subtitle: 'Runs without internet connection',
      icon: Monitor,
    },
    {
      title: 'Inventory and stock alerts',
      subtitle: 'Real-time ledger & reorders',
      icon: Boxes,
    },
    {
      title: 'Backup and restore',
      subtitle: 'Local copies & email export',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="border-y border-[#E2E8F0] bg-white py-6">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 p-2 rounded-lg transition-colors"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] shrink-0 border border-blue-100">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#64748B] mt-0.5 line-clamp-1">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
