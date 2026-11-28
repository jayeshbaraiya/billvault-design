import React, { useState } from 'react';
import {
  FileText,
  Boxes,
  ClipboardList,
  Check,
  ArrowRight,
  AlertTriangle,
  Printer,
  User,
  CreditCard,
  BookOpen,
} from 'lucide-react';
import { INVENTORY_SAMPLE_DATA } from '../data/billvaultData';

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'invoices' | 'inventory' | 'records'>('invoices');

  const tabs = [
    { id: 'invoices', label: 'Invoices', icon: FileText },
    { id: 'inventory', label: 'Inventory', icon: Boxes },
    { id: 'records', label: 'Records', icon: ClipboardList },
  ] as const;

  return (
    <section
      id="showcase"
      className="scroll-mt-[88px] pt-14 pb-14 sm:pt-16 sm:pb-16 lg:pt-24 lg:pb-24 bg-slate-50/70 border-y border-[#E2E8F0]"
    >
      <div className="container-custom">
        {/* Section Heading & Description: Centered with comfortable 20-24px side padding */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 px-5 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
            Product Showcase
          </p>
          <h2 className="text-h2 text-[#0F172A] tracking-tight mb-3">
            Designed for speed, clarity, and daily reliability.
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
            Explore how Billvault handles your daily transactions, stock movements, and financial books in one streamlined workspace.
          </p>
        </div>

        {/* Tab Bar: Full-width 3-column segmented control without horizontal scrolling */}
        <div className="w-full max-w-xl mx-auto mb-8 sm:mb-10">
          <div
            role="tablist"
            aria-label="Product Showcase Tabs"
            className="w-full grid grid-cols-3 p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-xs gap-1"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-center gap-1.5 py-2.5 px-1 sm:px-3 rounded-lg text-[13px] sm:text-sm font-semibold transition-all duration-150 min-h-[44px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    isActive
                      ? 'bg-[#2563EB] text-white shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  {/* Icon visible above 400px; hidden below 400px to ensure perfect fit on 360px without wrapping */}
                  <Icon className="w-4 h-4 shrink-0 hidden min-[400px]:inline-block" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 1: Invoices */}
        {activeTab === 'invoices' && (
          <div
            id="panel-invoices"
            role="tabpanel"
            aria-labelledby="tab-invoices"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-8 lg:p-10 shadow-xs"
          >
            {/* Checklist */}
            <div className="lg:col-span-5 flex flex-col justify-center px-2 sm:px-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                Billing & Taxation
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4">
                Fast, compliant invoicing for Indian GST standards.
              </h3>
              <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
                Issue clean bills in seconds. Billvault computes CGST, SGST, IGST, item-level discounts, and prints professional receipts formatted for standard printers.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  'Full GST & Non-GST invoice support with custom numbering',
                  'Instant customer & product lookup with auto-fill rates',
                  'Automatic tax calculation, discounts, and round-off',
                  'Amount in words generated automatically in Indian numbering',
                  'Print-ready invoices with PDF export and multi-page support',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0F172A]">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual: Invoice Mockup */}
            <div className="lg:col-span-7 w-full">
              {/* MOBILE DEDICATED INVOICE CARD (< 768px) */}
              <div className="block md:hidden w-full rounded-xl border border-slate-200 bg-white p-4 shadow-xs text-left">
                {/* Row 1: Tax Invoice on left, GST Active badge on right */}
                <div className="flex items-center justify-between gap-2 pb-1">
                  <h4 className="text-base font-bold text-[#0F172A] leading-tight">
                    Tax Invoice
                  </h4>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[11px] border border-emerald-200 shrink-0">
                    GST Active
                  </span>
                </div>

                {/* Row 2: Invoice number single line, no wrapping */}
                <div className="text-xs font-mono text-[#64748B] whitespace-nowrap mb-2">
                  #INV-2026-0842
                </div>

                {/* Row 3: Date and Place of Supply 2-column mini grid */}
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

                {/* Row 4: Customer name and GSTIN break-all */}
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

              {/* TABLET & DESKTOP LAYOUT (>= 768px): Exact as before */}
              <div className="hidden md:block rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5 shadow-inner">
                <div className="bg-white rounded-lg border border-slate-200 p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#2563EB]">Billvault POS</span>
                      <h4 className="text-sm font-bold text-[#0F172A]">Tax Invoice #INV-2026-0842</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-xs font-semibold">GST Active</span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-500 border border-slate-200 px-2 py-0.5 rounded bg-slate-50">
                        <Printer className="w-3 h-3" /> Print
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 mb-3 bg-slate-50/80 p-2.5 rounded">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Buyer:</span>
                      <strong className="text-slate-800">Shree Balaji Traders</strong>
                      <div className="text-[11px] text-slate-500">GSTIN: 24AAACB1234D1Z2</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 block">Dispatch Date:</span>
                      <span className="text-slate-800 font-medium">14 Oct 2026</span>
                      <div className="text-[11px] text-slate-500">State: Gujarat (24)</div>
                    </div>
                  </div>

                  <div className="overflow-x-auto custom-scrollbar border border-slate-200 rounded">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100/80 text-slate-700 font-semibold text-[11px]">
                        <tr>
                          <th className="py-1.5 px-2.5">Item</th>
                          <th className="py-1.5 px-2 text-right">Qty</th>
                          <th className="py-1.5 px-2 text-right">Rate</th>
                          <th className="py-1.5 px-2 text-right">GST</th>
                          <th className="py-1.5 px-2.5 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-1.5 px-2.5 font-medium">Cotton fabric (Roll)</td>
                          <td className="py-1.5 px-2 text-right">100 m</td>
                          <td className="py-1.5 px-2 text-right">₹180</td>
                          <td className="py-1.5 px-2 text-right text-slate-500">5%</td>
                          <td className="py-1.5 px-2.5 text-right font-medium">₹18,900</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 px-2.5 font-medium">Corrugated Packing box</td>
                          <td className="py-1.5 px-2 text-right">50 pcs</td>
                          <td className="py-1.5 px-2 text-right">₹45</td>
                          <td className="py-1.5 px-2 text-right text-slate-500">18%</td>
                          <td className="py-1.5 px-2.5 text-right font-medium">₹2,655</td>
                        </tr>
                        <tr>
                          <td className="py-1.5 px-2.5 font-medium">Thermal Receipt roll</td>
                          <td className="py-1.5 px-2 text-right">20 rolls</td>
                          <td className="py-1.5 px-2 text-right">₹65</td>
                          <td className="py-1.5 px-2 text-right text-slate-500">12%</td>
                          <td className="py-1.5 px-2.5 text-right font-medium">₹1,456</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500">Amount in Words: Twenty Three Thousand Eleven Only</span>
                    <div className="text-right">
                      <span className="text-slate-500 mr-2">Grand Total:</span>
                      <strong className="text-base text-[#0F172A]">₹23,011.00</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Inventory */}
        {activeTab === 'inventory' && (
          <div
            id="panel-inventory"
            role="tabpanel"
            aria-labelledby="tab-inventory"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-8 lg:p-10 shadow-xs"
          >
            {/* Checklist */}
            <div className="lg:col-span-5 flex flex-col justify-center px-2 sm:px-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                Stock & Warehouse
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4">
                Real-time inventory ledger with low-stock alerts.
              </h3>
              <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
                Never run out of high-demand items. Every purchase automatically adds stock, every invoice deducts it, and returns immediately adjust current quantities.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  'Real-time stock ledger tracking opening, incoming, and outgoing balances',
                  'Proactive low-stock warnings to trigger vendor reorders in time',
                  'Item categorization by brands, unit metrics, and HSN codes',
                  'Automated stock adjustments on customer sales returns',
                  'Zero discrepancies with verified purchase order entries',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0F172A]">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual: Stock Ledger + Flow */}
            <div className="lg:col-span-7 flex flex-col gap-4 w-full min-w-0">
              {/* Process Flow Badge Chain */}
              <div className="rounded-xl bg-slate-900 text-white p-3.5 sm:p-4 text-xs shadow-xs">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Automated Stock Lifecycle
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs">
                  <span className="px-2.5 py-1 bg-slate-800 rounded font-medium text-slate-200">Purchase</span>
                  <ArrowRight className="w-3 h-3 text-[#2563EB] shrink-0" />
                  <span className="px-2.5 py-1 bg-blue-900/60 text-blue-200 border border-blue-700/50 rounded font-medium">Stock increases</span>
                  <ArrowRight className="w-3 h-3 text-[#2563EB] shrink-0" />
                  <span className="px-2.5 py-1 bg-slate-800 rounded font-medium text-slate-200">Invoice</span>
                  <ArrowRight className="w-3 h-3 text-[#2563EB] shrink-0" />
                  <span className="px-2.5 py-1 bg-slate-800 text-amber-200 border border-amber-800/40 rounded font-medium">Stock decreases</span>
                  <ArrowRight className="w-3 h-3 text-[#2563EB] shrink-0" />
                  <span className="px-2.5 py-1 bg-slate-800 text-emerald-300 rounded font-medium">Sales Return</span>
                </div>
              </div>

              {/* Stock Ledger Table (Scrollable within container) */}
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 shadow-xs w-full min-w-0">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                    Current Stock Ledger
                  </h4>
                  <span className="text-[11px] text-[#64748B]">Updated: Real-time</span>
                </div>

                <div className="w-full overflow-x-auto custom-scrollbar border border-slate-200 rounded-lg">
                  <table className="w-full text-left text-xs min-w-[360px]">
                    <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[11px]">
                      <tr>
                        <th className="py-2 px-2.5">Product Name</th>
                        <th className="py-2 px-2 text-right">Opening</th>
                        <th className="py-2 px-2 text-right">In</th>
                        <th className="py-2 px-2 text-right">Out</th>
                        <th className="py-2 px-2 text-right">Current</th>
                        <th className="py-2 px-2 text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      {INVENTORY_SAMPLE_DATA.map((row) => (
                        <tr key={row.product} className="hover:bg-slate-50/80">
                          <td className="py-2 px-2.5 font-medium text-slate-900">{row.product}</td>
                          <td className="py-2 px-2 text-right text-slate-500">{row.opening}</td>
                          <td className="py-2 px-2 text-right text-emerald-600 font-medium">+{row.incoming}</td>
                          <td className="py-2 px-2 text-right text-slate-500">-{row.outgoing}</td>
                          <td className="py-2 px-2 text-right font-bold text-slate-900">{row.current}</td>
                          <td className="py-2 px-2 text-center">
                            {row.status === 'Low Stock' ? (
                              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
                                <AlertTriangle className="w-2.5 h-2.5" /> Low Stock
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                                In Stock
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Records */}
        {activeTab === 'records' && (
          <div
            id="panel-records"
            role="tabpanel"
            aria-labelledby="tab-records"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-8 lg:p-10 shadow-xs"
          >
            {/* Checklist */}
            <div className="lg:col-span-5 flex flex-col justify-center px-2 sm:px-0">
              <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                Business Records
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] mb-4">
                Customers, payment registers, and daily Rojmel cashbook.
              </h3>
              <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
                Keep flawless accounts without accounting complexity. View customer balances, filter payments by tender, and balance your cashbook at the close of every business day.
              </p>

              <ul className="flex flex-col gap-3">
                {[
                  'Complete customer profiles with GSTIN, billing, and shipping details',
                  'Multi-mode payment tracking across cash, bank transfer, and cheque',
                  'Built-in daily Rojmel cashbook for shop income and expenses',
                  'Customer-wise transaction history and outstanding balance ledger',
                  'Daily cash tally with zero placeholder dashes or missing data',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0F172A]">
                    <div className="w-5 h-5 rounded-full bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual: 3 Small Cards with Real Labels (No "—" dashes!) */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              {/* Card 1: Customers */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-[#2563EB]">
                    <User className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">Customers</h4>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Name</span>
                      <strong className="text-slate-800">Shree Balaji Traders</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">GSTIN</span>
                      <span className="font-mono text-slate-700">24AAACB1234D1Z2</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Location</span>
                      <span className="text-slate-700">Bhavnagar, Gujarat</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Pending Dues:</span>
                  <span className="font-semibold text-emerald-600">₹0 (Paid)</span>
                </div>
              </div>

              {/* Card 2: Payments */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-[#2563EB]">
                    <CreditCard className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">Payments</h4>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Cash Received</span>
                      <strong className="text-slate-800">₹42,500</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Bank / NEFT</span>
                      <strong className="text-slate-800">₹89,200</strong>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Cheque Cleared</span>
                      <strong className="text-slate-800">₹16,500</strong>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Total Settled:</span>
                  <span className="font-bold text-[#0F172A]">₹1,48,200</span>
                </div>
              </div>

              {/* Card 3: Rojmel */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3 text-[#2563EB]">
                    <BookOpen className="w-4 h-4" />
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">Rojmel</h4>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Opening Cash</span>
                      <span className="text-slate-700">₹12,400</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Today's Inflow</span>
                      <span className="font-semibold text-emerald-600">+₹28,900</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Today's Outflow</span>
                      <span className="font-semibold text-rose-600">-₹9,150</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Closing Cash:</span>
                  <span className="font-bold text-[#2563EB]">₹32,150</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
