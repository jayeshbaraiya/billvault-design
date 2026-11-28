export interface PricingPlan {
  id: string;
  period: string;
  name: string;
  price: string;
  originalPrice?: string;
  duration: string;
  cloudBackup: boolean;
  prioritySupport: boolean;
  updates: string;
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMMON_PRICING_FEATURES = [
  "Unlimited Invoices",
  "GST Reports",
  "Customer Management",
  "Product Management",
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "free-trial",
    period: "FREE TRIAL",
    name: "Free Trial",
    price: "₹0",
    duration: "15 Days",
    cloudBackup: false,
    prioritySupport: false,
    updates: "—",
  },
  {
    id: "three-months",
    period: "3 MONTHS",
    name: "Starter",
    price: "₹999",
    duration: "90 Days",
    cloudBackup: false,
    prioritySupport: false,
    updates: "—",
  },
  {
    id: "six-months",
    period: "6 MONTHS",
    name: "Popular",
    price: "₹1,799",
    originalPrice: "₹1,998",
    duration: "180 Days",
    cloudBackup: true,
    prioritySupport: false,
    updates: "—",
    highlighted: true,
  },
  {
    id: "one-year",
    period: "1 YEAR",
    name: "Best Value",
    price: "₹2,999",
    originalPrice: "₹3,996",
    duration: "365 Days",
    cloudBackup: true,
    prioritySupport: true,
    updates: "—",
  },
  {
    id: "lifetime",
    period: "LIFETIME",
    name: "Ultimate",
    price: "₹9,999",
    duration: "Forever",
    cloudBackup: true,
    prioritySupport: true,
    updates: "Free updates forever",
  },
];

export const PRICING_NOTES = [
  "Prices are in Indian Rupees.",
  "Licence keys are delivered by email after payment.",
  "Licences are prepaid for a fixed period and do not renew automatically.",
  "Cloud backup and priority support availability depends on selected plan.",
];

export const FAQS: FaqItem[] = [
  {
    question: "What happens when my licence expires?",
    answer: "A fixed-period licence can be renewed when it expires.",
  },
  {
    question: "Does Billvault work without an active licence?",
    answer: "Details available on request.",
  },
  {
    question: "Is my licence tied to your computer?",
    answer: "Machine-bound licensing associates a licence with the authorised computer.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes. Billvault includes a 15-day trial with no credit card required.",
  },
  {
    question: "Does Billvault support GST and Non-GST invoices?",
    answer: "Yes. Billvault supports both GST and Non-GST workflows.",
  },
  {
    question: "Can I manage inventory?",
    answer: "Inventory supports stock tracking, purchases, invoices, returns and related records.",
  },
  {
    question: "Can I back up my database?",
    answer: "Use local backup and restore plus email backup. Cloud backup depends on the selected plan.",
  },
  {
    question: "How can I contact Billvault?",
    answer: "Email jayeshkumarbaraiya247@gmail.com or WhatsApp +91 92655 04108.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Install",
    description: "Install Billvault on Windows.",
  },
  {
    step: "02",
    title: "Set up your business",
    description: "Add your business, customers, products and opening stock.",
  },
  {
    step: "03",
    title: "Start billing",
    description: "Create invoices, record payments, manage stock and track daily business.",
  },
];

export const SECURITY_ITEMS = [
  {
    title: "Machine-bound licence",
    description: "Licence keys are bound to your authorized Windows computer to secure business data.",
  },
  {
    title: "Hashed passwords",
    description: "Protected operator accounts with cryptographic password hashing.",
  },
  {
    title: "Email OTP verification",
    description: "High-security verification codes sent directly to your registered business email.",
  },
  {
    title: "Local backup",
    description: "Full offline control of your database with local export and automated email archives.",
  },
];

export const TRUST_STRIP_ITEMS = [
  {
    title: "GST and Non-GST billing",
    desc: "Tax invoices & simple bills",
    icon: "file-text",
  },
  {
    title: "Works offline on Windows",
    desc: "No internet required",
    icon: "monitor",
  },
  {
    title: "Inventory and stock alerts",
    desc: "Real-time ledger & reorder",
    icon: "boxes",
  },
  {
    title: "Backup and restore",
    desc: "Local & email copies",
    icon: "shield-check",
  },
];

export const SIX_FEATURES = [
  {
    id: "invoices",
    title: "Unlimited GST / Non-GST Invoices",
    description: "Create compliant GST or plain bills with automatic tax calculation, discounts, and instant print/PDF.",
    badge: "Billing",
  },
  {
    id: "customers",
    title: "Customer Management",
    description: "Maintain verified customer profiles, shipping & billing addresses, GSTIN numbers, and transaction history.",
    badge: "CRM",
  },
  {
    id: "inventory",
    title: "Product and Inventory",
    description: "Track live stock quantities, categories, brands, HSN/SAC codes, and receive proactive low-stock warnings.",
    badge: "Stock",
  },
  {
    id: "purchases",
    title: "Purchases and Payments",
    description: "Record vendor purchase bills, log payments by cash, bank, or cheque, and track pending dues accurately.",
    badge: "Ledger",
  },
  {
    id: "returns",
    title: "Sales Returns and Rojmel",
    description: "Handle customer goods returns with automated stock returns and manage daily cashbook income and expenses.",
    badge: "Accounts",
  },
  {
    id: "backup",
    title: "Backup and Restore",
    description: "Keep your data safe with local database snapshots, complete restore capabilities, and automated email backup.",
    badge: "Security",
  },
];

export const INVENTORY_SAMPLE_DATA = [
  { product: "Cotton fabric", opening: "40", incoming: "24", outgoing: "38", current: "26", status: "In Stock" },
  { product: "Packing box", opening: "85", incoming: "50", outgoing: "112", current: "23", status: "In Stock" },
  { product: "Receipt roll", opening: "18", incoming: "20", outgoing: "31", current: "7", status: "Low Stock" },
  { product: "Blue ink set", opening: "12", incoming: "10", outgoing: "17", current: "5", status: "Low Stock" },
];

export const CONTACT_DETAILS = {
  business: "Billvault",
  owner: "Jayeshkumar Baraiya",
  location: "Bhavnagar, Gujarat, India",
  email: "jayeshkumarbaraiya247@gmail.com",
  phone: "+91 92655 04108",
  whatsappUrl: "https://wa.me/919265504108",
};

export const DOWNLOAD_METADATA = {
  platform: "Windows",
  application: "Billvault Desktop",
  version: "Not specified",
  fileSize: "Not specified",
  downloadUnavailableNotice: "The Billvault download link is not currently available.",
  installerName: "Billvault-Setup.exe",
};

export const DOWNLOAD_QUICK_FACTS = [
  {
    label: "Latest version",
    value: "Not specified",
    subtext: "Current build",
    icon: "layers",
  },
  {
    label: "File size",
    value: "Not specified",
    subtext: "Executable installer",
    icon: "hard-drive",
  },
  {
    label: "Operating system",
    value: "Windows 10 / 11",
    subtext: "64-bit architecture",
    icon: "monitor",
  },
  {
    label: "Offline capability",
    value: "100% Offline",
    subtext: "Local PC database",
    icon: "wifi-off",
  },
];

export const DOWNLOAD_STEPS = [
  {
    step: "01",
    title: "Download",
    description: "Get the Billvault Windows application installer package directly to your computer.",
  },
  {
    step: "02",
    title: "Install",
    description: "Install MongoDB Community Server if not already present, then run the Billvault setup.",
  },
  {
    step: "03",
    title: "Start your free trial",
    description: "Launch Billvault, enter your business details, and enjoy full access for 15 days.",
  },
];

export const SYSTEM_REQUIREMENTS = {
  minimum: {
    title: "Minimum Requirements",
    badge: "Basic Setup",
    items: [
      "Operating System: Windows 10 (64-bit)",
      "Database: MongoDB Community Server (Local service)",
      "Processor: Intel Core i3 / AMD Dual-Core (2.0 GHz)",
      "Memory (RAM): 4 GB",
      "Storage: 500 MB free disk space",
      "Internet: Needed only during initial installation download",
    ],
  },
  recommended: {
    title: "Recommended Requirements",
    badge: "Optimal Performance",
    items: [
      "Operating System: Windows 11 (64-bit)",
      "Database: MongoDB Community Server + MongoDB Compass",
      "Processor: Intel Core i5 / AMD Ryzen 5 or higher",
      "Memory (RAM): 8 GB or higher",
      "Storage: 2 GB SSD storage for growing transaction records",
      "Display: 1366 × 768 or higher display resolution",
    ],
  },
};

export const MONGODB_RESOURCES = {
  communityDownload: "https://www.mongodb.com/try/download/community",
  communityGuide: "https://www.mongodb.com/docs/manual/installation/",
  compassDownload: "https://www.mongodb.com/try/download/compass",
  compassDocumentation: "https://www.mongodb.com/docs/compass/",
};

export const DOWNLOAD_FAQS = [
  {
    question: "What should I do if I encounter installation problems?",
    answer:
      "Ensure your computer runs a 64-bit version of Windows 10 or 11 and that MongoDB Community Server is installed. Make sure you run the installer with Administrator permissions. If you need assistance, contact our support team via email or WhatsApp.",
  },
  {
    question: "Why does Windows SmartScreen or my antivirus show a warning?",
    answer:
      "Windows Defender SmartScreen flags newly released executables until they establish reputation with Microsoft's servers. To proceed, click 'More info' on the prompt, then click 'Run anyway'. Billvault is clean, machine-bound desktop software published directly for your business.",
  },
  {
    question: "How do I update Billvault when a new version is released?",
    answer:
      "Simply download the updated installer and run it over your current installation. Your business invoices, customer directories, and inventory records remain stored safely in your local MongoDB database.",
  },
  {
    question: "Should I back up my data before updating?",
    answer:
      "Yes. While updates preserve existing database files, it is always recommended practice to export a local database backup or use Billvault's email backup feature before installing any system update.",
  },
  {
    question: "How can I get technical support for installation?",
    answer:
      "You can contact owner Jayeshkumar Baraiya directly by email at jayeshkumarbaraiya247@gmail.com or via WhatsApp at +91 92655 04108. We reply within 2 working days.",
  },
];

export interface LegalBullet {
  label?: string;
  text: string;
}

export interface LegalContact {
  owner: string;
  email: string;
  location: string;
}

export interface LegalSection {
  id: string;
  number: string;
  title: string;
  introduction?: string;
  bullets?: LegalBullet[];
  paragraphs?: string[];
  calloutBox?: string;
  calloutStyle?: 'blue' | 'amber';
  calloutIcon?: 'info' | 'shield' | 'scale';
  contact?: LegalContact;
}

export interface LegalDocument {
  title: string;
  breadcrumbLabel: string;
  subtitle: string;
  effectiveDate: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  sections: LegalSection[];
}

export const PRIVACY_POLICY_CONTENT: LegalDocument = {
  title: "Privacy Policy",
  breadcrumbLabel: "Privacy Policy",
  subtitle: "How Billvault collects, uses and protects your information.",
  effectiveDate: "October 2, 2026",
  seoTitle: "Privacy Policy | Billvault",
  seoDescription:
    "Read how Billvault collects, uses and protects your information. Contact us for any privacy or data protection question.",
  canonicalPath: "/privacy-policy",
  sections: [
    {
      id: "information-we-collect",
      number: "01",
      title: "Information We Collect",
      introduction: "To provide our billing services, we collect:",
      bullets: [
        {
          label: "Account Data:",
          text: " Your name (or business name), email address, and login credentials.",
        },
        {
          label: "Financial & Client Data:",
          text: " Information you input into Billvault to generate invoices, which may include your clients' names, addresses, and payment details.",
        },
        {
          label: "Usage Data:",
          text: " Diagnostic data regarding how the software is accessed and used.",
        },
      ],
    },
    {
      id: "how-we-use-your-information",
      number: "02",
      title: "How We Use Your Information",
      introduction: "We use the collected data exclusively to:",
      bullets: [
        { text: "Provide, operate, and maintain the Billvault software." },
        {
          text: "Process transactions and send related information, including invoices and confirmations.",
        },
        {
          text: "Provide customer support and respond to technical issues.",
        },
        { text: "Improve the software's functionality and security." },
      ],
    },
    {
      id: "data-security-and-storage",
      number: "03",
      title: "Data Security and Storage",
      paragraphs: [
        "We implement industry-standard security measures to protect your personal and financial data.",
      ],
      calloutBox:
        "However, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.",
    },
    {
      id: "data-sharing-and-disclosure",
      number: "04",
      title: "Data Sharing and Disclosure",
      paragraphs: [
        "We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification with our business partners. We may disclose data if required by law or in response to valid requests by public authorities (e.g., a court or government agency).",
      ],
    },
    {
      id: "your-data-rights",
      number: "05",
      title: "Your Data Rights",
      paragraphs: [
        "You have the right to access, update, or delete the personal information we have on you. You can request a full export of your data or request account deletion by contacting us directly.",
      ],
    },
    {
      id: "changes-to-this-privacy-policy",
      number: "06",
      title: "Changes to This Privacy Policy",
      paragraphs: [
        'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date."',
      ],
    },
    {
      id: "contact-us",
      number: "07",
      title: "Contact Us",
      paragraphs: [
        "For any questions regarding your privacy or data protection, please contact:",
      ],
      contact: {
        owner: "Jayeshkumar Baraiya",
        email: "jayeshkumarbaraiya247@gmail.com",
        location: "Bhavnagar, Gujarat, India",
      },
    },
  ],
};

export const TERMS_CONTENT: LegalDocument = {
  title: "Terms and Conditions",
  breadcrumbLabel: "Terms and Conditions",
  subtitle: "The terms that apply when you use Billvault.",
  effectiveDate: "October 2, 2026",
  seoTitle: "Terms and Conditions | Billvault",
  seoDescription:
    "Read the Terms and Conditions for using Billvault billing software, including licence, user responsibilities, liability and governing law.",
  canonicalPath: "/terms",
  sections: [
    {
      id: "agreement-to-terms",
      number: "1",
      title: "Agreement to Terms",
      paragraphs: [
        "By accessing or using Billvault, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not use our service.",
      ],
    },
    {
      id: "license-and-use-of-software",
      number: "2",
      title: "License and Use of Software",
      paragraphs: [
        "Billvault grants you a non-exclusive, non-transferable, revocable license to use the software strictly for managing your business billing and invoicing. You may not reverse engineer, duplicate, or resell the software.",
      ],
    },
    {
      id: "user-responsibilities",
      number: "3",
      title: "User Responsibilities",
      paragraphs: [
        "You are solely responsible for the accuracy of the data, invoices, and financial records generated using Billvault. You agree not to use the software for any illegal activities, including tax fraud or generating falsified documents.",
      ],
    },
    {
      id: "account-security",
      number: "4",
      title: "Account Security",
      paragraphs: [
        "You are responsible for safeguarding the password that you use to access Billvault. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.",
      ],
    },
    {
      id: "limitation-of-liability",
      number: "5",
      title: "Limitation of Liability",
      calloutStyle: "amber",
      calloutIcon: "shield",
      paragraphs: [
        "Billvault and its owner, Jayeshkumar Baraiya, shall not be held liable for any indirect, incidental, or consequential damages, including loss of profits, data, or business interruptions, arising from the use or inability to use the software.",
      ],
    },
    {
      id: "termination",
      number: "6",
      title: "Termination",
      paragraphs: [
        "We may terminate or suspend your account immediately, without prior notice or liability, for any reason, including without limitation if you breach the Terms.",
      ],
    },
    {
      id: "governing-law",
      number: "7",
      title: "Governing Law",
      calloutStyle: "blue",
      calloutIcon: "scale",
      paragraphs: [
        "These Terms shall be governed and construed in accordance with the laws of Gujarat, India, without regard to its conflict of law provisions. Any disputes will be subject to the exclusive jurisdiction of the courts in Bhavnagar, Gujarat.",
      ],
    },
    {
      id: "contact-us",
      number: "8",
      title: "Contact Us",
      paragraphs: [
        "If you have any questions about these Terms, please contact us:",
      ],
      contact: {
        owner: "Jayeshkumar Baraiya",
        email: "jayeshkumarbaraiya247@gmail.com",
        location: "Bhavnagar, Gujarat, India",
      },
    },
  ],
};


