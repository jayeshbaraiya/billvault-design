import React from 'react';
import { ShieldAlert, ArrowRight, Info, CheckCircle2 } from 'lucide-react';

export const DownloadSmartScreenCallout: React.FC = () => {
  return (
    <section className="section-padding bg-slate-50/70 border-t border-[#E2E8F0]">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto rounded-2xl border border-blue-200/80 bg-blue-50/40 p-6 sm:p-8 shadow-xs">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-blue-100 text-[#2563EB] shrink-0 border border-blue-200">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight">
                Windows shows a SmartScreen or antivirus warning?
              </h3>
              <p className="text-sm text-[#64748B] mt-1 leading-relaxed">
                Because Billvault is distributed directly for Indian businesses rather than through the Microsoft Store, Windows Defender SmartScreen may display an informational "Unrecognized app" dialog on the first run.
              </p>
            </div>
          </div>

          {/* Calm 2-Step Guide */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-5 border-t border-blue-100">
            <div className="flex items-start gap-3 bg-white/80 p-3.5 rounded-xl border border-blue-100/70">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-[#2563EB] font-bold text-xs shrink-0 mt-0.5">
                1
              </span>
              <div>
                <strong className="text-sm font-semibold text-[#0F172A] block">
                  Click "More info"
                </strong>
                <span className="text-xs text-[#64748B]">
                  Click the small underlined text under the initial Windows Defender prompt.
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-white/80 p-3.5 rounded-xl border border-blue-100/70">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-[#2563EB] font-bold text-xs shrink-0 mt-0.5">
                2
              </span>
              <div>
                <strong className="text-sm font-semibold text-[#0F172A] block">
                  Click "Run anyway"
                </strong>
                <span className="text-xs text-[#64748B]">
                  Click the button that appears at the bottom to continue with setup.
                </span>
              </div>
            </div>
          </div>

          {/* Verified Publisher Note */}
          <div className="mt-5 pt-4 border-t border-blue-100 flex items-center gap-2 text-xs text-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              The installer is authored and published by <strong>Billvault</strong> (Jayeshkumar Baraiya, Bhavnagar, Gujarat). It contains zero adware, third-party toolbars, or telemetry.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
