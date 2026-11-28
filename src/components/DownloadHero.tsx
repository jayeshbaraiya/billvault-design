import React from 'react';
import { CheckCircle2, ShieldCheck, Printer, Check, FileText } from 'lucide-react';
import { DOWNLOAD_METADATA } from '../data/billvaultData';

interface DownloadHeroProps {
  onDownloadClick: () => void;
  onOpenTrial: () => void;
}

export const DownloadHero: React.FC<DownloadHeroProps> = ({ onDownloadClick, onOpenTrial }) => {
  const isSpecified = (val?: string) =>
    Boolean(val && !val.toLowerCase().includes('not specified') && val.trim().length > 0);
  const showVersion = isSpecified(DOWNLOAD_METADATA.version);
  const showFileSize = isSpecified(DOWNLOAD_METADATA.fileSize);

  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-blue-100/50 via-blue-50/20 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-semibold text-[#2563EB] tracking-wide mb-5">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
              Windows desktop software
            </div>

            {/* H1 Heading */}
            <h1 className="text-h1 text-[#0F172A] tracking-tight mb-4">
              Download Billvault for Windows
            </h1>

            {/* Supporting line (max 20 words): exactly 16 words */}
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-8 max-w-xl">
              Install Billvault on Windows to manage GST invoices, live inventory, customers, and daily cashbook securely offline.
            </p>

            {/* Primary Action Button */}
            <div className="w-full sm:w-auto flex flex-col items-start gap-3 mb-6">
              <button
                type="button"
                onClick={onDownloadClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-base font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-all duration-150 min-h-[48px] shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                aria-label="Download Billvault for Windows"
              >
                {/* Windows 4-square icon */}
                <svg
                  className="w-5 h-5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.951-1.8" />
                </svg>
                <span>Download for Windows</span>
              </button>

              {/* Version and file size: never show 'Not specified'. If unavailable, show only '64-bit Windows' */}
              <div className="text-xs text-[#475569] flex flex-wrap items-center gap-2">
                {showVersion && (
                  <>
                    <span>
                      Version: <strong className="text-[#0F172A] font-semibold">{DOWNLOAD_METADATA.version}</strong>
                    </span>
                    <span className="text-slate-300">·</span>
                  </>
                )}
                {showFileSize && (
                  <>
                    <span>
                      File size: <strong className="text-[#0F172A] font-semibold">{DOWNLOAD_METADATA.fileSize}</strong>
                    </span>
                    <span className="text-slate-300">·</span>
                  </>
                )}
                <span className="font-medium text-[#475569]">64-bit Windows</span>
              </div>
            </div>

            {/* Reassurance Row */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#64748B]">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>15-day free trial</span>
              <span className="text-slate-300">·</span>
              <span>No credit card required</span>
            </div>
          </div>

          {/* Right Column: Polished App Mockup Card */}
          <div className="lg:col-span-6 w-full min-w-0">
            <div className="relative mx-auto max-w-2xl lg:max-w-none">
              {/* Subtle background glow */}
              <div
                className="absolute -inset-3 bg-gradient-to-tr from-blue-600/15 via-blue-400/10 to-indigo-500/15 rounded-2xl blur-xl -z-10"
                aria-hidden="true"
              />

              {/* Windows Window Container */}
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-xl">
                {/* Windows Title Bar */}
                <div className="flex items-center justify-between bg-[#0F172A] px-3.5 py-2 text-xs text-slate-300 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="font-semibold text-slate-200">Billvault Desktop</span>
                    <span className="text-slate-500">|</span>
                    <span className="text-slate-400 text-[11px]">Invoice Manager - v1.4</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-80">
                    <span className="w-2.5 h-0.5 bg-slate-400 block" />
                    <span className="w-2.5 h-2.5 border border-slate-400 block" />
                    <span className="text-slate-400 text-xs leading-none">✕</span>
                  </div>
                </div>

                {/* Mobile View (< 768px): Dedicated responsive invoice layout */}
                <div className="block md:hidden p-4 bg-white text-xs">
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <h2 className="text-base font-bold text-[#0F172A] leading-tight">Tax Invoice</h2>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[11px] border border-emerald-200 shrink-0">
                      GST Active
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#64748B] whitespace-nowrap mb-2">#INV-2026-0842</div>
                  <div className="grid grid-cols-2 gap-2 py-2 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-[10px] text-[#64748B] block">Date</span>
                      <strong className="text-slate-800 font-bold block truncate">14 Oct 2026</strong>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#64748B] block">Place of Supply</span>
                      <strong className="text-slate-800 font-bold block truncate">Gujarat (24)</strong>
                    </div>
                  </div>
                  <div className="py-2 border-t border-slate-100 text-xs">
                    <span className="text-[10px] text-[#64748B] block">Billed To</span>
                    <strong className="text-slate-900 font-bold block truncate">Shree Balaji Traders</strong>
                    <span className="text-[11px] font-mono text-[#64748B] block break-all mt-0.5">
                      GSTIN: 24AAACB1234D1Z2
                    </span>
                  </div>
                  <div className="py-2 border-t border-slate-100 divide-y divide-slate-100">
                    <div className="py-2 flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">Cotton Fabric (100% Khadi)</div>
                        <div className="text-[11px] text-[#64748B]">100 m × ₹180 (GST 5%)</div>
                      </div>
                      <span className="text-xs font-bold text-[#0F172A]">₹18,900.00</span>
                    </div>
                    <div className="py-2 flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">Corrugated Packaging Box</div>
                        <div className="text-[11px] text-[#64748B]">50 pcs × ₹45 (GST 18%)</div>
                      </div>
                      <span className="text-xs font-bold text-[#0F172A]">₹2,655.00</span>
                    </div>
                    <div className="py-2 flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">Thermal Receipt Paper</div>
                        <div className="text-[11px] text-[#64748B]">20 rolls × ₹75 (GST 12%)</div>
                      </div>
                      <span className="text-xs font-bold text-[#0F172A]">₹1,500.00</span>
                    </div>
                  </div>
                  {/* Mobile Totals breakdown */}
                  <div className="pt-2 pb-1 border-t border-slate-100 text-[11px] space-y-1">
                    <div className="flex justify-between text-[#64748B]">
                      <span>Subtotal</span>
                      <span className="font-medium text-slate-700">₹21,750.00</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>CGST (2.5%)</span>
                      <span className="font-medium text-slate-700">₹630.50</span>
                    </div>
                    <div className="flex justify-between text-[#64748B]">
                      <span>SGST (2.5%)</span>
                      <span className="font-medium text-slate-700">₹630.50</span>
                    </div>
                  </div>
                  <div className="pt-2 pb-2 border-t border-slate-100">
                    <div className="p-2 rounded-lg bg-blue-50/80 border border-blue-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">Grand Total</span>
                      <span className="text-base font-extrabold text-[#2563EB]">₹23,011.00</span>
                    </div>
                  </div>
                </div>

                {/* Desktop & Tablet View (>= 768px): Dark sidebar + invoice */}
                <div className="hidden md:flex min-h-[380px] bg-slate-50 text-xs">
                  {/* Dark Sidebar */}
                  <div className="w-36 sm:w-44 bg-[#0F172A] p-3 text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 mb-2">
                        Menu
                      </div>
                      <nav className="flex flex-col gap-1">
                        <div className="px-2 py-1.5 rounded text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Dashboard</span>
                        </div>
                        <div className="px-2 py-1.5 rounded bg-[#2563EB] text-white font-medium flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Invoices</span>
                          </div>
                          <span className="text-[9px] bg-blue-400/40 px-1 rounded">Active</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Customers</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Inventory</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Rojmel</span>
                        </div>
                      </nav>
                    </div>

                    <div className="rounded bg-slate-800/80 p-2 text-[10px] border border-slate-700/60">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span>System Offline</span>
                      </div>
                      <div className="text-slate-400 text-[9px] mt-0.5">Local PC Storage</div>
                    </div>
                  </div>

                  {/* Main Invoice Panel */}
                  <div className="flex-1 p-3.5 bg-white flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between border-b border-slate-100 pb-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="font-bold text-sm text-[#0F172A]">Invoice #INV-2026-0842</h2>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200">
                              GST Active
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            Customer: <strong className="text-slate-700">Shree Balaji Traders</strong>
                          </p>
                        </div>
                        <span className="text-[10px] text-slate-500">Date: 14 Oct 2026</span>
                      </div>

                      <table className="w-full text-left text-[11px] border border-slate-200 rounded">
                        <thead className="bg-slate-50 text-slate-600 font-semibold">
                          <tr>
                            <th className="py-1 px-2">Item</th>
                            <th className="py-1 px-2 text-right">Qty</th>
                            <th className="py-1 px-2 text-right">Rate</th>
                            <th className="py-1 px-2 text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-slate-700">
                          <tr>
                            <td className="py-1 px-2 font-medium">Cotton Fabric (Khadi)</td>
                            <td className="py-1 px-2 text-right">100 m</td>
                            <td className="py-1 px-2 text-right">₹180</td>
                            <td className="py-1 px-2 text-right font-medium">₹18,000</td>
                          </tr>
                          <tr>
                            <td className="py-1 px-2 font-medium">Corrugated Box</td>
                            <td className="py-1 px-2 text-right">50 pcs</td>
                            <td className="py-1 px-2 text-right">₹45</td>
                            <td className="py-1 px-2 text-right font-medium">₹2,250</td>
                          </tr>
                          <tr>
                            <td className="py-1 px-2 font-medium">Thermal Receipt Roll</td>
                            <td className="py-1 px-2 text-right">20 rolls</td>
                            <td className="py-1 px-2 text-right">₹75</td>
                            <td className="py-1 px-2 text-right font-medium">₹1,500</td>
                          </tr>
                        </tbody>
                      </table>

                      {/* Small totals block for visual balance */}
                      <div className="mt-2 p-2 rounded bg-slate-50 border border-slate-100 text-[11px] space-y-0.5">
                        <div className="flex justify-between text-slate-500">
                          <span>Subtotal</span>
                          <span className="font-medium text-slate-700">₹21,750.00</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>CGST (2.5%)</span>
                          <span className="font-medium text-slate-700">₹630.50</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>SGST (2.5%)</span>
                          <span className="font-medium text-slate-700">₹630.50</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[10px] text-slate-400 italic">Twenty Three Thousand Eleven Only</span>
                      <div className="text-right">
                        <span className="text-[10px] text-[#64748B] block">Grand Total</span>
                        <strong className="text-sm font-bold text-[#2563EB]">₹23,011.00</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
