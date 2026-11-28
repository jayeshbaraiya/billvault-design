import React from 'react';
import { Download, ArrowRight, Check, Printer, FileText, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onOpenTrialModal: () => void;
  onOpenDownloadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTrialModal, onOpenDownloadModal }) => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-24 lg:pt-20 lg:pb-28">
      {/* Background soft radial glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-blue-100/50 via-blue-50/20 to-transparent blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Small pill badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-semibold text-[#2563EB] tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
              Windows desktop billing software
            </div>

            {/* H1 Heading */}
            <h1 className="text-h1 text-[#0F172A] tracking-tight mb-5">
              The Smart Billing Software for Indian Businesses
            </h1>

            {/* Supporting line (max 25 words) */}
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed mb-8 max-w-xl">
              Create GST and non-GST invoices, track live inventory, manage customers, and record daily cashbook on your Windows desktop.
            </p>

            {/* Two buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto mb-6">
              <button
                type="button"
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-all duration-150 min-h-[44px] shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenDownloadModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors min-h-[44px] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-[#64748B]" />
                Download
              </button>
            </div>

            {/* Reassurance Row */}
            <div className="flex items-center gap-2 text-xs sm:text-sm text-[#64748B]">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span>15-day free trial</span>
              <span className="text-slate-300">·</span>
              <span>No credit card required</span>
            </div>
          </div>

          {/* Right Column: ONE Polished App Mockup */}
          <div className="lg:col-span-6 w-full min-w-0">
            <div className="relative mx-auto max-w-2xl lg:max-w-none">
              {/* Subtle background glow */}
              <div
                className="absolute -inset-3 bg-gradient-to-tr from-blue-600/15 via-blue-400/10 to-indigo-500/15 rounded-2xl blur-xl -z-10"
                aria-hidden="true"
              />

              {/* Windows Window Container */}
              <div className="overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-2xl">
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

                {/* DEDICATED MOBILE INVOICE VIEW (< 768px): Dark sidebar hidden, full width card with 16px inner padding */}
                <div className="block md:hidden p-4 bg-white text-xs">
                  {/* Row 1: Tax Invoice on left, GST Active badge on right */}
                  <div className="flex items-center justify-between gap-2 pb-1">
                    <h2 className="text-base font-bold text-[#0F172A] leading-tight">
                      Tax Invoice
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[11px] border border-emerald-200 shrink-0">
                      GST Active
                    </span>
                  </div>

                  {/* Row 2: #INV-2026-0842 in a smaller muted font, single line, no wrapping */}
                  <div className="text-xs font-mono text-[#64748B] whitespace-nowrap mb-2">
                    #INV-2026-0842
                  </div>

                  {/* Row 3: Date and Place of Supply side by side in a 2-column mini grid */}
                  <div className="grid grid-cols-2 gap-2 py-2 border-t border-slate-100 text-xs">
                    <div className="min-w-0">
                      <span className="text-[10px] text-[#64748B] block">Date</span>
                      <strong className="text-slate-800 font-bold block truncate">14 Oct 2026</strong>
                    </div>
                    <div className="min-w-0 text-right">
                      <span className="text-[10px] text-[#64748B] block">Place of Supply</span>
                      <strong className="text-slate-800 font-bold block truncate">Gujarat (24)</strong>
                    </div>
                  </div>

                  {/* Row 4: Customer name, and GSTIN below it in small monospace-style font */}
                  <div className="py-2 border-t border-slate-100 text-xs min-w-0">
                    <span className="text-[10px] text-[#64748B] block">Billed To</span>
                    <strong className="text-slate-900 font-bold block truncate">Shree Balaji Traders</strong>
                    <span className="text-[11px] font-mono text-[#64748B] block break-all mt-0.5">
                      GSTIN: 24AAACB1234D1Z2
                    </span>
                  </div>

                  {/* Items: Compact Card Rows (No wide table) */}
                  <div className="py-2 border-t border-slate-100 divide-y divide-slate-100">
                    <div className="py-2.5 flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#0F172A] leading-snug break-words">
                          Cotton Fabric (100% Khadi)
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          100 m × ₹180 (GST 5%)
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#0F172A] whitespace-nowrap">
                          ₹18,900.00
                        </span>
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#0F172A] leading-snug break-words">
                          Corrugated Packaging Box
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          50 pcs × ₹45 (GST 18%)
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#0F172A] whitespace-nowrap">
                          ₹2,655.00
                        </span>
                      </div>
                    </div>

                    <div className="py-2.5 flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-[#0F172A] leading-snug break-words">
                          Thermal Receipt Roll (80mm)
                        </div>
                        <div className="text-[11px] text-[#64748B] mt-0.5">
                          20 rolls × ₹65 (GST 12%)
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-bold text-[#0F172A] whitespace-nowrap">
                          ₹1,456.00
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Totals Block */}
                  <div className="pt-2 pb-3 border-t border-slate-100 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-[#64748B]">
                      <span>Subtotal</span>
                      <span className="font-medium text-slate-800">₹21,550.00</span>
                    </div>
                    <div className="flex items-center justify-between text-[#64748B]">
                      <span>CGST</span>
                      <span className="font-medium text-slate-800">₹730.50</span>
                    </div>
                    <div className="flex items-center justify-between text-[#64748B]">
                      <span>SGST</span>
                      <span className="font-medium text-slate-800">₹730.50</span>
                    </div>

                    {/* Highlighted Grand Total row with soft blue background */}
                    <div className="mt-2 p-2.5 rounded-lg bg-blue-50/80 border border-blue-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A]">Grand Total</span>
                      <span className="text-base font-extrabold text-[#2563EB] whitespace-nowrap">
                        ₹23,011.00
                      </span>
                    </div>

                    <p className="text-[11px] italic text-[#64748B] pt-1 leading-tight">
                      Amount in words: Twenty Three Thousand Eleven Only
                    </p>
                  </div>

                  {/* Action Buttons: 2 in one row, equal width, min-height 44px */}
                  <div className="pt-2 flex flex-col min-[340px]:flex-row gap-2">
                    <button
                      type="button"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#0F172A] text-xs font-semibold min-h-[44px] transition-colors shadow-2xs"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>Print PDF</span>
                    </button>
                    <button
                      type="button"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold min-h-[44px] transition-colors shadow-2xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>

                {/* TABLET & DESKTOP LAYOUT (>= 768px): Full sidebar mockup preserved exactly as before */}
                <div className="hidden md:flex min-h-[390px] sm:min-h-[420px] bg-slate-50 text-xs">
                  {/* Dark Sidebar */}
                  <div className="w-36 sm:w-44 bg-[#0F172A] p-3 text-slate-300 flex flex-col justify-between shrink-0 border-r border-slate-800">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-2 mb-2">
                        Main Menu
                      </div>
                      <nav className="flex flex-col gap-1">
                        <div className="px-2 py-1.5 rounded text-slate-400 hover:text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Dashboard</span>
                        </div>
                        <div className="px-2 py-1.5 rounded bg-[#2563EB] text-white font-medium flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Invoices</span>
                          </div>
                          <span className="text-[9px] bg-blue-400/40 px-1 rounded">New</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 hover:text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Customers</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 hover:text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Inventory</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 hover:text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Purchases</span>
                        </div>
                        <div className="px-2 py-1.5 rounded text-slate-400 hover:text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                          <span>Rojmel</span>
                        </div>
                      </nav>
                    </div>

                    {/* Offline Status indicator */}
                    <div className="rounded bg-slate-800/80 p-2 text-[10px] border border-slate-700/60">
                      <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>System Offline</span>
                      </div>
                      <div className="text-slate-400 text-[9px] mt-0.5">Database: Local PC</div>
                    </div>
                  </div>

                  {/* Main Invoice Screen: Filled realistic sample data */}
                  <div className="flex-1 p-3.5 sm:p-4.5 bg-white flex flex-col justify-between overflow-x-hidden">
                    <div>
                      {/* Invoice Top Details */}
                      <div className="flex items-start justify-between border-b border-slate-100 pb-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <h2 className="font-bold text-sm text-[#0F172A]">Tax Invoice #INV-2026-0842</h2>
                            <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold text-[10px] border border-emerald-200">
                              GST Active
                            </span>
                          </div>
                          <p className="text-[11px] text-[#64748B] mt-0.5">
                            Customer: <strong className="text-slate-700">Shree Balaji Traders</strong> (GSTIN: 24AAACB1234D1Z2)
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 block">Date: 14 Oct 2026</span>
                          <span className="text-[10px] font-medium text-slate-700 block">Place of Supply: Gujarat (24)</span>
                        </div>
                      </div>

                      {/* Realistic Items Table */}
                      <div className="overflow-x-auto custom-scrollbar border border-slate-200 rounded-md">
                        <table className="w-full text-left text-[11px]">
                          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                            <tr>
                              <th className="py-1.5 px-2">Item Description</th>
                              <th className="py-1.5 px-2 text-right">Qty</th>
                              <th className="py-1.5 px-2 text-right">Rate</th>
                              <th className="py-1.5 px-2 text-right">Tax</th>
                              <th className="py-1.5 px-2 text-right">Total</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            <tr className="hover:bg-slate-50/70">
                              <td className="py-1.5 px-2 font-medium">Cotton Fabric (100% Khadi)</td>
                              <td className="py-1.5 px-2 text-right">100 m</td>
                              <td className="py-1.5 px-2 text-right">₹180</td>
                              <td className="py-1.5 px-2 text-right text-slate-500">5%</td>
                              <td className="py-1.5 px-2 text-right font-medium">₹18,900</td>
                            </tr>
                            <tr className="hover:bg-slate-50/70">
                              <td className="py-1.5 px-2 font-medium">Corrugated Packaging Box</td>
                              <td className="py-1.5 px-2 text-right">50 pcs</td>
                              <td className="py-1.5 px-2 text-right">₹45</td>
                              <td className="py-1.5 px-2 text-right text-slate-500">18%</td>
                              <td className="py-1.5 px-2 text-right font-medium">₹2,655</td>
                            </tr>
                            <tr className="hover:bg-slate-50/70">
                              <td className="py-1.5 px-2 font-medium">Thermal Receipt Roll (80mm)</td>
                              <td className="py-1.5 px-2 text-right">20 rolls</td>
                              <td className="py-1.5 px-2 text-right">₹65</td>
                              <td className="py-1.5 px-2 text-right text-slate-500">12%</td>
                              <td className="py-1.5 px-2 text-right font-medium">₹1,456</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Invoice Footer / Totals */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 bg-slate-50/50 -mx-3.5 -mb-3.5 p-3 rounded-b-lg">
                      <div className="flex items-center justify-between text-[11px] mb-2">
                        <div className="text-slate-500">
                          <span>CGST (₹730.50) + SGST (₹730.50) included</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-slate-600">Grand Total:</span>
                          <span className="text-sm font-bold text-[#0F172A] tracking-tight">₹23,011.00</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] text-slate-400 italic">
                          Amount in words: Twenty Three Thousand Eleven Only
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded text-[10px] font-medium text-slate-700 shadow-2xs">
                            <Printer className="w-3 h-3 text-slate-500" />
                            Print PDF
                          </span>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#2563EB] text-white rounded text-[10px] font-semibold shadow-2xs">
                            <Check className="w-3 h-3" />
                            Save
                          </span>
                        </div>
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
