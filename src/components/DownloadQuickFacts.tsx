import React from 'react';
import { Layers, HardDrive, Monitor, WifiOff } from 'lucide-react';
import { DOWNLOAD_QUICK_FACTS } from '../data/billvaultData';

export const DownloadQuickFacts: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    layers: Layers,
    'hard-drive': HardDrive,
    monitor: Monitor,
    'wifi-off': WifiOff,
  };

  return (
    <section className="border-y border-[#E2E8F0] bg-white py-6">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {DOWNLOAD_QUICK_FACTS.map((item) => {
            const IconComponent = iconMap[item.icon] || Monitor;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 p-3 rounded-xl bg-slate-50/60 border border-slate-200/70"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] shrink-0 border border-blue-100">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-medium text-[#64748B] block truncate">
                    {item.label}
                  </span>
                  <strong className="text-sm font-bold text-[#0F172A] block truncate">
                    {item.value}
                  </strong>
                  <span className="text-[10px] text-slate-400 block truncate">
                    {item.subtext}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
