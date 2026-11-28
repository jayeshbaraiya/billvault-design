import React from 'react';
import { KeyRound, Lock, MailCheck, HardDrive } from 'lucide-react';
import { SECURITY_ITEMS } from '../data/billvaultData';

export const SecuritySection: React.FC = () => {
  const icons = [KeyRound, Lock, MailCheck, HardDrive];

  return (
    <section id="security" className="bg-[#0F172A] text-white py-16 sm:py-20 scroll-mt-[88px]">
      <div className="container-custom">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-2">
            Security & Compliance
          </p>
          <h2 className="text-h2 text-white tracking-tight mb-3">
            Hardware-bound licensing and offline privacy.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Your billing records, customer tax numbers, and pricing stay completely on your machine. No third-party cloud leaks or forced exposure.
          </p>
        </div>

        {/* 4 Security Items in Compact Dark Navy Band */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SECURITY_ITEMS.map((item, idx) => {
            const Icon = icons[idx] || KeyRound;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-slate-800/60 border border-slate-700/60 p-5 sm:p-6 transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
