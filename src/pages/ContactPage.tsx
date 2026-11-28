import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronRight,
  Mail,
  Phone,
  Building,
  User,
  MapPin,
  Clock,
  Check,
  Copy,
  ArrowRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  CreditCard,
  KeyRound,
  RotateCcw,
  Headphones,
  Download,
  Sparkles,
} from 'lucide-react';
import { CONTACT_DETAILS } from '../data/billvaultData';

// ============================================================================
// WEB3FORMS ACCESS KEY CONFIGURATION:
// 1. Get your free access key at https://web3forms.com (takes 10 seconds, no credit card).
// 2. Paste your access key between the quotes below:
// 3. Save the file. Your form will now send messages directly to your email!
// ============================================================================
export const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';

export type ContactTopic =
  | 'Purchases'
  | 'Licence key'
  | 'Renewal'
  | 'Technical support'
  | 'Other';

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  topic: ContactTopic;
  message: string;
  consent: boolean;
  botcheck: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  topic?: string;
  message?: string;
  consent?: string;
}

interface ContactPageProps {
  onNavigateHome: (hash?: string) => void;
  onNavigateDownload?: () => void;
  onNavigatePrivacy?: () => void;
  onOpenTrialModal: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
  onNavigateDownload,
  onNavigatePrivacy,
  onOpenTrialModal,
}) => {
  // Form State
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    phone: '',
    topic: 'Purchases',
    message: '',
    consent: false,
    botcheck: '',
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmittedTime, setLastSubmittedTime] = useState<number>(0);
  const [emailCopied, setEmailCopied] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const topicSelectRef = useRef<HTMLSelectElement>(null);
  const messageTextareaRef = useRef<HTMLTextAreaElement>(null);
  const consentCheckboxRef = useRef<HTMLInputElement>(null);

  // SEO Updates
  useEffect(() => {
    const originalTitle = document.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');

    const contactTitle = 'Contact Billvault | Billing Software Support in India';
    const contactDesc =
      'Contact Billvault for purchases, licence keys, renewals or support. Send a message, email or WhatsApp us. We reply within 2 working days.';

    document.title = contactTitle;

    if (metaDescription) metaDescription.setAttribute('content', contactDesc);
    if (ogTitle) ogTitle.setAttribute('content', contactTitle);
    if (ogDescription) ogDescription.setAttribute('content', contactDesc);
    if (ogUrl) ogUrl.setAttribute('content', 'https://jayesh247-11.github.io/billvault/contact');
    if (twitterTitle) twitterTitle.setAttribute('content', contactTitle);
    if (twitterDescription) twitterDescription.setAttribute('content', contactDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://jayesh247-11.github.io/billvault/contact');

    return () => {
      document.title = originalTitle;
      const homeDesc =
        'Billvault is desktop billing software for Indian businesses to manage invoices, customers, products, inventory, payments and sales returns.';
      if (metaDescription) metaDescription.setAttribute('content', homeDesc);
      if (ogTitle) ogTitle.setAttribute('content', originalTitle);
      if (ogDescription) ogDescription.setAttribute('content', homeDesc);
      if (twitterTitle) twitterTitle.setAttribute('content', originalTitle);
      if (twitterDescription) twitterDescription.setAttribute('content', homeDesc);
      if (canonical) canonical.setAttribute('href', window.location.origin + '/');
    };
  }, []);

  // Validation Logic
  const validate = (data: ContactFormData): FormErrors => {
    const newErrors: FormErrors = {};

    if (!data.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    } else if (data.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
    }

    if (!data.topic) {
      newErrors.topic = 'Please select a topic.';
    }

    if (!data.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (data.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    } else if (data.message.length > 1000) {
      newErrors.message = 'Message must not exceed 1000 characters.';
    }

    if (!data.consent) {
      newErrors.consent = 'You must agree to the Privacy Policy to submit.';
    }

    return newErrors;
  };

  const handleBlur = (field: keyof ContactFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validationErrors = validate(formData);
    setErrors(validationErrors);
  };

  const handleChange = (
    field: keyof ContactFormData,
    value: string | boolean
  ) => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);

    if (touched[field]) {
      const validationErrors = validate(updatedData);
      setErrors(validationErrors);
    }
  };

  const handleTopicCardClick = (selectedTopic: ContactTopic) => {
    setFormData((prev) => ({ ...prev, topic: selectedTopic }));
    if (formRef.current) {
      const navOffset = 96;
      const pos = formRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: pos - navOffset, behavior: 'smooth' });
      setTimeout(() => {
        topicSelectRef.current?.focus();
      }, 400);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DETAILS.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Mark all as touched
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      topic: true,
      message: true,
      consent: true,
    });

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Focus first invalid field
      if (validationErrors.fullName) {
        fullNameInputRef.current?.focus();
      } else if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.topic) {
        topicSelectRef.current?.focus();
      } else if (validationErrors.message) {
        messageTextareaRef.current?.focus();
      } else if (validationErrors.consent) {
        consentCheckboxRef.current?.focus();
      }
      return;
    }

    // Bot honeypot check
    if (formData.botcheck) {
      // Silently ignore bot submission
      setIsSuccess(true);
      return;
    }

    // Rate limit check: 30 seconds
    const now = Date.now();
    if (now - lastSubmittedTime < 30000) {
      const remainingSec = Math.ceil((30000 - (now - lastSubmittedTime)) / 1000);
      setSubmitError(
        `Please wait ${remainingSec} seconds before sending another message.`
      );
      return;
    }

    // Warn in console if key is placeholder
    const isPlaceholderKey =
      !WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE';
    if (isPlaceholderKey) {
      console.warn(
        '[Billvault Contact Form] Web3Forms access key is not set. Please paste your free key in WEB3FORMS_ACCESS_KEY at the top of src/pages/ContactPage.tsx.'
      );
    }

    setIsSubmitting(true);

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Billvault website: ${formData.topic} from ${formData.fullName.trim()}`,
        from_name: 'Billvault Website',
        name: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim() || 'Not provided',
        topic: formData.topic,
        message: formData.message.trim(),
        botcheck: formData.botcheck,
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setIsSuccess(true);
        setLastSubmittedTime(Date.now());
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch {
      setSubmitError(
        'Could not send your message. Please try again or email us directly at ' +
          CONTACT_DETAILS.email +
          '.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      topic: 'Purchases',
      message: '',
      consent: false,
      botcheck: '',
    });
    setTouched({});
    setErrors({});
    setIsSuccess(false);
    setSubmitError(null);
  };

  return (
    <div className="flex-1 bg-white">
      {/* 2. Compact Hero Band */}
      <header className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-10 sm:py-14">
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-[#64748B]">
              <li>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="hover:text-[#2563EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded"
                >
                  Home
                </a>
              </li>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </li>
              <li className="font-semibold text-[#0F172A]" aria-current="page">
                Contact
              </li>
            </ol>
          </nav>

          {/* Heading and Green Response Pill */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-h1 text-[#0F172A] tracking-tight mb-2">
                Contact us
              </h1>
              <p className="text-base sm:text-lg text-[#64748B] max-w-2xl leading-relaxed">
                For purchases, licence keys, renewals or support, write to us. We reply within 2 working days.
              </p>
            </div>

            {/* Response Time Pill */}
            <div className="shrink-0">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/90 text-xs font-semibold text-emerald-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                We reply within 2 working days
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="container-custom py-12 sm:py-16">
        {/* 4. "How can we help?" Topic Cards Strip */}
        <section aria-labelledby="help-topics-title" className="mb-12">
          <div className="mb-6">
            <h2
              id="help-topics-title"
              className="text-xs font-bold uppercase tracking-wider text-[#2563EB]"
            >
              How can we help?
            </h2>
            <p className="text-sm text-[#64748B] mt-1">
              Select a category to pre-fill your inquiry topic:
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {/* Topic 1: Purchases */}
            <button
              type="button"
              onClick={() => handleTopicCardClick('Purchases')}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer min-h-[96px] flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                formData.topic === 'Purchases'
                  ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-blue-300 hover:bg-white hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#2563EB] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <CreditCard className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="mt-3">
                <span className="font-bold text-sm text-[#0F172A] block">
                  Purchases
                </span>
                <span className="text-xs text-[#64748B]">
                  New software licences
                </span>
              </div>
            </button>

            {/* Topic 2: Licence keys */}
            <button
              type="button"
              onClick={() => handleTopicCardClick('Licence key')}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer min-h-[96px] flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                formData.topic === 'Licence key'
                  ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-blue-300 hover:bg-white hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#2563EB] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <KeyRound className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="mt-3">
                <span className="font-bold text-sm text-[#0F172A] block">
                  Licence keys
                </span>
                <span className="text-xs text-[#64748B]">
                  Activations & machine keys
                </span>
              </div>
            </button>

            {/* Topic 3: Renewals */}
            <button
              type="button"
              onClick={() => handleTopicCardClick('Renewal')}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer min-h-[96px] flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                formData.topic === 'Renewal'
                  ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-blue-300 hover:bg-white hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#2563EB] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <RotateCcw className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="mt-3">
                <span className="font-bold text-sm text-[#0F172A] block">
                  Renewals
                </span>
                <span className="text-xs text-[#64748B]">
                  Extend active subscription
                </span>
              </div>
            </button>

            {/* Topic 4: Technical support */}
            <button
              type="button"
              onClick={() => handleTopicCardClick('Technical support')}
              className={`p-4 sm:p-5 rounded-xl border text-left transition-all duration-200 cursor-pointer min-h-[96px] flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                formData.topic === 'Technical support'
                  ? 'border-[#2563EB] bg-blue-50/70 shadow-xs'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] hover:border-blue-300 hover:bg-white hover:shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-blue-100/70 text-[#2563EB] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <Headphones className="w-4 h-4" />
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#2563EB] group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="mt-3">
                <span className="font-bold text-sm text-[#0F172A] block">
                  Technical support
                </span>
                <span className="text-xs text-[#64748B]">
                  Windows setup & database
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* 3. Main Area: 2 Columns on Desktop (58% Left Form / 42% Right Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: The Contact Form Card (~58% -> col-span-7) */}
          <div
            ref={formRef}
            id="contact-form"
            className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs scroll-mt-[100px]"
          >
            {isSuccess ? (
              /* Success Panel */
              <div
                className="py-10 text-center flex flex-col items-center justify-center animate-fadeIn"
                role="region"
                aria-live="polite"
              >
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mb-5 shadow-xs">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F172A] tracking-tight mb-2">
                  Message sent
                </h3>
                <p className="text-base text-[#64748B] max-w-md mx-auto mb-8 leading-relaxed">
                  Thanks, we will reply within 2 working days. You can also contact us on WhatsApp if you need immediate assistance.
                </p>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-all min-h-[48px] shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              /* The Form */
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                    Send us a message
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    Fill in the form below and we will get back to you shortly.
                  </p>
                </div>

                {/* Submit Error Alert */}
                {submitError && (
                  <div
                    className="mb-6 rounded-xl border border-red-200 bg-red-50/80 p-4 flex items-start gap-3 text-sm text-red-900 animate-fadeIn"
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-medium">{submitError}</p>
                      <p className="text-xs text-red-700">
                        Or write to us directly at{' '}
                        <a
                          href={`mailto:${CONTACT_DETAILS.email}`}
                          className="font-semibold underline hover:text-red-950"
                        >
                          {CONTACT_DETAILS.email}
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                {/* Honeypot Botcheck (Hidden from legitimate users) */}
                <input
                  type="checkbox"
                  name="botcheck"
                  id="botcheck"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                  checked={!!formData.botcheck}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      botcheck: e.target.checked ? 'spam' : '',
                    }))
                  }
                />

                <div className="space-y-5">
                  {/* Full Name Field */}
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      ref={fullNameInputRef}
                      type="text"
                      id="full-name"
                      name="name"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      onBlur={() => handleBlur('fullName')}
                      aria-required="true"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'full-name-error' : undefined}
                      placeholder="e.g. Rajesh Shah"
                      className={`w-full h-12 px-4 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                        errors.fullName && touched.fullName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-[#CBD5E1] hover:border-slate-400'
                      }`}
                    />
                    {errors.fullName && touched.fullName && (
                      <p
                        id="full-name-error"
                        className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* 2-Column: Email and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Email address <span className="text-red-500">*</span>
                      </label>
                      <input
                        ref={emailInputRef}
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        onBlur={() => handleBlur('email')}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="rajesh@business.com"
                        className={`w-full h-12 px-4 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] ${
                          errors.email && touched.email
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-[#CBD5E1] hover:border-slate-400'
                        }`}
                      />
                      {errors.email && touched.email && (
                        <p
                          id="email-error"
                          className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Phone / WhatsApp Field */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        Phone / WhatsApp <span className="text-xs text-slate-400 font-normal">(optional)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        inputMode="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        onBlur={() => handleBlur('phone')}
                        placeholder="+91 98765 43210"
                        className="w-full h-12 px-4 rounded-xl border border-[#CBD5E1] hover:border-slate-400 text-sm text-[#0F172A] placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  {/* Topic Dropdown */}
                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                    >
                      Inquiry topic <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        ref={topicSelectRef}
                        id="topic"
                        name="topic"
                        value={formData.topic}
                        onChange={(e) =>
                          handleChange('topic', e.target.value as ContactTopic)
                        }
                        onBlur={() => handleBlur('topic')}
                        aria-required="true"
                        aria-invalid={!!errors.topic}
                        aria-describedby={errors.topic ? 'topic-error' : undefined}
                        className={`w-full h-12 px-4 rounded-xl border text-sm text-[#0F172A] bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] cursor-pointer appearance-none ${
                          errors.topic && touched.topic
                            ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                            : 'border-[#CBD5E1] hover:border-slate-400'
                        }`}
                      >
                        <option value="Purchases">Purchases — New licence purchase</option>
                        <option value="Licence key">Licence key — Key activation or verification</option>
                        <option value="Renewal">Renewal — Extending licence subscription</option>
                        <option value="Technical support">Technical support — Setup, MongoDB or Windows issue</option>
                        <option value="Other">Other — General feedback or inquiry</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </div>
                    {errors.topic && touched.topic && (
                      <p
                        id="topic-error"
                        className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  {/* Message Field with Live Counter */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-[#0F172A]"
                      >
                        Your message <span className="text-red-500">*</span>
                      </label>
                      <span
                        className={`text-xs font-mono ${
                          formData.message.length > 950
                            ? 'text-red-500 font-bold'
                            : 'text-slate-400'
                        }`}
                      >
                        {formData.message.length}/1000
                      </span>
                    </div>
                    <textarea
                      ref={messageTextareaRef}
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={1000}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      onBlur={() => handleBlur('message')}
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      placeholder="Please describe what you need assistance with..."
                      className={`w-full p-4 rounded-xl border text-sm text-[#0F172A] placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-y min-h-[120px] ${
                        errors.message && touched.message
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                          : 'border-[#CBD5E1] hover:border-slate-400'
                      }`}
                    />
                    {errors.message && touched.message && (
                      <p
                        id="message-error"
                        className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Required Privacy Consent Checkbox */}
                  <div>
                    <div className="flex items-start gap-3">
                      <input
                        ref={consentCheckboxRef}
                        type="checkbox"
                        id="consent"
                        name="consent"
                        checked={formData.consent}
                        onChange={(e) => handleChange('consent', e.target.checked)}
                        onBlur={() => handleBlur('consent')}
                        aria-required="true"
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'consent-error' : undefined}
                        className="w-4 h-4 mt-0.5 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB] cursor-pointer"
                      />
                      <label
                        htmlFor="consent"
                        className="text-xs sm:text-sm text-[#64748B] leading-relaxed cursor-pointer"
                      >
                        I agree to the{' '}
                        <a
                          href="/privacy-policy"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onNavigatePrivacy) {
                              onNavigatePrivacy();
                            } else {
                              onNavigateHome();
                            }
                          }}
                          className="text-[#2563EB] font-semibold hover:underline"
                        >
                          Privacy Policy
                        </a>
                        .
                      </label>
                    </div>
                    {errors.consent && touched.consent && (
                      <p
                        id="consent-error"
                        className="text-xs text-red-600 font-medium mt-1.5 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  {/* Submit Button & Subtext */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold text-base transition-all duration-150 min-h-[48px] shadow-sm hover:shadow active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send message</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-center text-[#64748B] mt-3">
                      We only use your details to reply to your message.
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* RIGHT COLUMN: Stacked Contact Cards (~42% -> col-span-5) */}
          <div className="lg:col-span-5 space-y-5">
            {/* 1. Email Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-2xs hover:border-slate-300 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200/80 text-[#2563EB] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0F172A]">
                    Email us
                  </h3>
                  <p className="text-xs text-[#64748B]">Direct inbox support</p>
                </div>
              </div>

              <div className="mb-4">
                <span className="text-sm font-semibold text-[#0F172A] block break-all font-mono">
                  {CONTACT_DETAILS.email}
                </span>
                <span className="text-xs text-slate-500 mt-0.5 block">
                  Typical response within 2 working days.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`mailto:${CONTACT_DETAILS.email}?subject=Billvault%20Inquiry`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold min-h-[44px] transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-lg bg-white hover:bg-slate-100 border border-[#CBD5E1] text-xs font-medium text-[#0F172A] min-h-[44px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  aria-label="Copy email address"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* 2. WhatsApp Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-2xs hover:border-slate-300 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/80 text-emerald-600 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#0F172A]">
                    WhatsApp chat
                  </h3>
                  <p className="text-xs text-[#64748B]">Fast chat & inquiries</p>
                </div>
              </div>

              <div className="mb-4">
                <span className="text-sm font-semibold text-[#0F172A] block font-mono">
                  {CONTACT_DETAILS.phone}
                </span>
                <span className="text-xs text-slate-500 mt-0.5 block">
                  Quick answers for licence activations.
                </span>
              </div>

              <a
                href={CONTACT_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold min-h-[44px] transition-colors shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>

            {/* 3. Business Information Card */}
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-2xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4 pb-2 border-b border-slate-200/60">
                Business information
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                {/* Row: Business */}
                <div className="flex items-start gap-3 pb-3 border-b border-slate-200/60">
                  <Building className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 text-xs block">Business</span>
                    <strong className="text-[#0F172A] font-semibold">
                      {CONTACT_DETAILS.business}
                    </strong>
                  </div>
                </div>

                {/* Row: Owner */}
                <div className="flex items-start gap-3 pb-3 border-b border-slate-200/60">
                  <User className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 text-xs block">Owner</span>
                    <strong className="text-[#0F172A] font-semibold">
                      {CONTACT_DETAILS.owner}
                    </strong>
                  </div>
                </div>

                {/* Row: Location */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 text-xs block">Location</span>
                    <strong className="text-[#0F172A] font-semibold">
                      {CONTACT_DETAILS.location}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5. Final CTA Block (Dark Navy Rounded) */}
        <div className="mt-16 sm:mt-20 rounded-2xl bg-[#0F172A] text-white p-8 sm:p-12 shadow-xl border border-slate-800 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-900/60 border border-blue-700/60 text-xs font-semibold text-blue-300 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              15-Day Free Trial Available
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              Ready to try Billvault?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mb-8 leading-relaxed">
              Download the Windows installer package or request a free 15-day trial licence for your business today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onOpenTrialModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm transition-all duration-150 min-h-[48px] shadow-sm hover:shadow active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onNavigateDownload) onNavigateDownload();
                  else window.location.href = '/download';
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm transition-all duration-150 min-h-[48px] border border-slate-700 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 text-slate-300" />
                <span>Download for Windows</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
