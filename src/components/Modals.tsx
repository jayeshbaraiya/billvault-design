import React, { useEffect } from 'react';
import { X, Download, Check, ShieldCheck, Mail, ArrowRight, Laptop } from 'lucide-react';
import { CONTACT_DETAILS, PRICING_PLANS } from '../data/billvaultData';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTrial: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ isOpen, onClose, onOpenTrial }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div className="relative w-full max-w-xl rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center border border-blue-100">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 id="download-modal-title" className="text-xl font-bold text-[#0F172A]">
              Download Billvault for Windows
            </h3>
            <p className="text-xs text-[#64748B]">Windows 10 / 11 (64-bit)</p>
          </div>
        </div>

        <p className="text-sm text-[#64748B] mb-6 leading-relaxed">
          Billvault is a standalone desktop application. All database tools and local tables run on your computer with complete offline privacy.
        </p>

        {/* System Details Box */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 mb-6 text-xs space-y-2">
          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Platform</span>
            <strong className="text-slate-800">Windows 10 / 11 (64-bit)</strong>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Licensing</span>
            <strong className="text-slate-800">15-Day Free Trial (or Activated Key)</strong>
          </div>
          <div className="flex justify-between py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Offline Mode</span>
            <strong className="text-emerald-700">100% Offline Capable</strong>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-slate-500">Database</span>
            <strong className="text-slate-800">Embedded Local Storage</strong>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`mailto:${CONTACT_DETAILS.email}?subject=Billvault%20Windows%20Download%20Request&body=Hello%20Jayeshkumar,%20please%20send%20me%20the%20Billvault%20Windows%20installer%20package.`}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-xs transition-colors min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            Request Installer by Email
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenTrial();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white border border-[#CBD5E1] text-[#0F172A] font-medium text-sm hover:bg-slate-50 transition-colors min-h-[44px]"
          >
            Start Free Trial
          </button>
        </div>

        <p className="mt-4 text-[11px] text-center text-slate-400">
          Need quick support? WhatsApp{' '}
          <a
            href={CONTACT_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2563EB] underline"
          >
            {CONTACT_DETAILS.phone}
          </a>
        </p>
      </div>
    </div>
  );
};

interface TrialModalProps {
  isOpen: boolean;
  selectedPlanId?: string;
  onClose: () => void;
}

export const TrialModal: React.FC<TrialModalProps> = ({ isOpen, selectedPlanId, onClose }) => {
  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) || PRICING_PLANS[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center border border-blue-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 id="trial-modal-title" className="text-xl font-bold text-[#0F172A]">
              {selectedPlan.price === '₹0' ? 'Start 15-Day Free Trial' : `Order ${selectedPlan.name} Licence`}
            </h3>
            <p className="text-xs text-[#64748B]">
              Price: <strong className="text-slate-900">{selectedPlan.price}</strong> ({selectedPlan.duration})
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 mb-6">
          <h4 className="text-xs font-bold text-[#2563EB] uppercase tracking-wider mb-2">
            What you get:
          </h4>
          <ul className="text-xs text-slate-700 space-y-1.5">
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Full access to unlimited GST & Non-GST invoicing</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Real-time inventory ledger and stock alerts</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>Customer management and daily Rojmel cashbook</span>
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#16A34A]" />
              <span>No credit card required for trial</span>
            </li>
          </ul>
        </div>

        <p className="text-xs text-[#64748B] mb-6 leading-relaxed">
          Licence keys and trial setup are issued by email. You can directly contact Jayeshkumar Baraiya to activate your machine-bound licence.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <a
            href={`mailto:${CONTACT_DETAILS.email}?subject=Billvault%20Licence%20Request%20-%20${encodeURIComponent(
              selectedPlan.name
            )}&body=Hello%20Jayeshkumar,%0D%0A%0D%0AI%20would%20like%20to%20get%20started%20with%20Billvault%20for%20my%20business.%0D%0ASelected%20Plan:%20${encodeURIComponent(
              selectedPlan.name
            )}%20(${selectedPlan.price})%0D%0APlease%20provide%20the%20download%20link%20and%20licence%20details.`}
            className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm shadow-xs transition-colors min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            Send Email Request
          </a>
          <a
            href={`https://wa.me/919265504108?text=Hello%20Jayeshkumar,%20I%20am%20interested%20in%20Billvault%20(${encodeURIComponent(
              selectedPlan.name
            )}%20-%20${selectedPlan.price}).%20Please%20guide%20me.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-xs transition-colors min-h-[44px]"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  isOpen: boolean;
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, type, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="relative w-full max-w-2xl max-h-[85vh] rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 flex flex-col">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id="legal-modal-title" className="text-xl font-bold text-[#0F172A] mb-1">
          {type === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
        </h3>
        <p className="text-xs text-[#64748B] mb-4 pb-3 border-b border-slate-100">
          Effective Date: October 2, 2026 · Billvault, Bhavnagar, Gujarat
        </p>

        <div className="overflow-y-auto custom-scrollbar pr-2 text-xs sm:text-sm text-slate-700 space-y-4">
          {type === 'privacy' ? (
            <>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">1. Information We Collect</h4>
                <p className="text-slate-600">
                  Billvault operates locally on your machine. Any business contact information, billing records, and inventory data entered into the software remain stored on your local drive.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">2. How We Use Your Information</h4>
                <p className="text-slate-600">
                  Data collected during licensing is used solely to generate machine-bound license keys, process transactions, and provide technical customer support.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">3. Data Security and Storage</h4>
                <p className="text-slate-600">
                  We implement industry-standard cryptographic techniques for password storage and hardware-bound licensing.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">4. Contact</h4>
                <p className="text-slate-600">
                  For privacy queries, contact owner Jayeshkumar Baraiya at {CONTACT_DETAILS.email}, Bhavnagar, Gujarat, India.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">1. Agreement to Terms</h4>
                <p className="text-slate-600">
                  By accessing or using Billvault, you agree to be bound by these Terms and Conditions.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">2. License and Use of Software</h4>
                <p className="text-slate-600">
                  Billvault grants you a non-exclusive, non-transferable, revocable license to use the software strictly for managing your business billing and invoicing. Reverse engineering is prohibited.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">3. Governing Law</h4>
                <p className="text-slate-600">
                  These Terms shall be governed and construed in accordance with the laws of Gujarat, India. Any disputes will be subject to the exclusive jurisdiction of the courts in Bhavnagar, Gujarat.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#2563EB] text-white text-xs font-semibold rounded-lg hover:bg-[#1D4ED8] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
