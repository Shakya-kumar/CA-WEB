import {
  BadgeCheck,
  BarChart3,
  BookOpenText,
  BriefcaseBusiness,
  Building2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Landmark,
  LineChart,
  LucideIcon,
  MessagesSquare,
  Scale,
  ShieldCheck,
  Sparkles,
  UsersRound
} from "lucide-react";

export const firm = {
  name: "Ankur Chouksey & Associates",
  descriptor: "CA + CS Professional Advisory Firm",
  city: "Bhopal",
  phone: "+91 98765 43210",
  email: "office@ankurchoukseyassociates.com",
  address: "Bhopal, Madhya Pradesh",
  whatsapp: "https://wa.me/919876543210"
};

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries-served" },
  { label: "Compliance Hub", href: "/startup-compliance-hub" },
  { label: "Contact", href: "/contact" }
];

export type Service = {
  slug: string;
  title: string;
  category: "CA Services" | "CS Services";
  description: string;
  icon: LucideIcon;
  overview: string;
  benefits: string[];
  process: string[];
  clients: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "taxation-advisory",
    title: "Taxation Advisory",
    category: "CA Services",
    description: "Structured tax guidance for founders, SMEs, professionals, and growing companies.",
    icon: Landmark,
    overview:
      "Practical tax advisory focused on compliance clarity, timely planning, and defensible documentation for businesses operating in Bhopal and across India.",
    benefits: ["Cleaner tax planning", "Reduced filing friction", "Better documentation", "Timely advisory support"],
    process: ["Review income and business model", "Assess applicable tax positions", "Prepare compliance calendar", "Support filing and advisory"],
    clients: ["Private limited companies", "LLPs", "SMEs", "Professional firms"],
    faqs: [
      { question: "Do you support ongoing tax advisory?", answer: "Yes. The firm can assist with recurring tax reviews, filing support, and business-specific planning." },
      { question: "Is this suitable for startups?", answer: "Yes. Early-stage founders benefit from setting up tax records and compliance routines correctly from the start." }
    ]
  },
  {
    slug: "gst-services",
    title: "GST Services",
    category: "CA Services",
    description: "GST registration, returns, reconciliation, and compliance support for operating businesses.",
    icon: FileCheck2,
    overview:
      "GST services designed to keep registrations, monthly returns, reconciliations, and notices aligned with business realities.",
    benefits: ["Registration guidance", "Return filing discipline", "Reconciliation support", "Notice response readiness"],
    process: ["Understand business supplies", "Check registration needs", "Set filing cadence", "Review returns and reconciliations"],
    clients: ["Retail businesses", "E-commerce sellers", "Manufacturers", "Service businesses"],
    faqs: [
      { question: "Can you help with GST registration in Bhopal?", answer: "Yes. The firm supports GST registration and follow-on compliance for Bhopal-based businesses." },
      { question: "Do you help with GST return filing?", answer: "Yes. Return filing, reconciliations, and compliance tracking can be supported." }
    ]
  },
  {
    slug: "financial-compliance",
    title: "Financial Compliance",
    category: "CA Services",
    description: "Financial statement, accounting, and statutory support built for accurate business records.",
    icon: BarChart3,
    overview:
      "A disciplined compliance layer for books, records, reporting, and periodic financial review, so leadership can make decisions with confidence.",
    benefits: ["Cleaner financial records", "Better reporting discipline", "Audit readiness", "Management visibility"],
    process: ["Review records", "Identify gaps", "Create compliance rhythm", "Support reporting and corrections"],
    clients: ["SMEs", "Founders", "Growing companies", "Professional firms"],
    faqs: [
      { question: "Do you handle accounting advisory?", answer: "Yes. The service includes accounting review and advisory support for stronger financial hygiene." },
      { question: "Can this help before audits?", answer: "Yes. Organized books and documentation reduce audit delays and avoidable back-and-forth." }
    ]
  },
  {
    slug: "audit-assistance",
    title: "Audit Assistance",
    category: "CA Services",
    description: "Preparation and documentation support for smoother audit and review cycles.",
    icon: ClipboardCheck,
    overview:
      "Audit assistance focused on documentation, schedules, financial records, and coordination so audit timelines stay predictable.",
    benefits: ["Organized documentation", "Reduced audit friction", "Improved financial controls", "Clear status tracking"],
    process: ["Collect records", "Prepare schedules", "Resolve gaps", "Coordinate audit support"],
    clients: ["Private limited companies", "LLPs", "SMEs", "Manufacturing businesses"],
    faqs: [
      { question: "Is audit assistance separate from statutory audit?", answer: "Yes. This service prepares records and documentation to support the audit process." },
      { question: "Can you help organize past records?", answer: "Yes. Prior period records can be reviewed and structured where practical." }
    ]
  },
  {
    slug: "accounting-advisory",
    title: "Accounting Advisory",
    category: "CA Services",
    description: "Accounting systems, bookkeeping review, and reporting structure for better control.",
    icon: LineChart,
    overview:
      "Advisory for businesses that want their accounts to become a management asset, not just a filing requirement.",
    benefits: ["Improved bookkeeping structure", "Better MIS readiness", "Cleaner ledgers", "Founder-friendly reporting"],
    process: ["Map current accounting flow", "Define reporting needs", "Standardize records", "Review periodically"],
    clients: ["Startups", "SMEs", "Service businesses", "E-commerce businesses"],
    faqs: [
      { question: "Do you set up accounting processes?", answer: "Yes. The firm can help design practical accounting routines and review structures." },
      { question: "Can this work with existing bookkeepers?", answer: "Yes. Advisory can complement internal or outsourced bookkeeping teams." }
    ]
  },
  {
    slug: "company-incorporation",
    title: "Company Incorporation",
    category: "CS Services",
    description: "Private limited company incorporation with documentation and post-incorporation guidance.",
    icon: Building2,
    overview:
      "End-to-end incorporation support for founders who want a clean, compliant company setup with early governance clarity.",
    benefits: ["Correct entity structure", "Documentation support", "Post-incorporation checklist", "Founder compliance guidance"],
    process: ["Assess business and founder needs", "Prepare documents", "File incorporation forms", "Guide early compliance"],
    clients: ["Startups", "Founders", "SMEs", "Professional ventures"],
    faqs: [
      { question: "Can you incorporate a private limited company in Bhopal?", answer: "Yes. The firm supports private limited incorporation and related documentation." },
      { question: "Do you guide post-incorporation compliance?", answer: "Yes. Early compliance milestones are explained so the company starts cleanly." }
    ]
  },
  {
    slug: "roc-filings",
    title: "ROC Filings",
    category: "CS Services",
    description: "MCA and ROC filing support for companies that need accuracy and timely compliance.",
    icon: FileText,
    overview:
      "ROC filing support for statutory forms, event-based filings, annual returns, and documentation that companies need to maintain good standing.",
    benefits: ["Timely MCA filings", "Reduced penalty risk", "Document discipline", "Clear compliance tracking"],
    process: ["Identify filing requirement", "Verify documents", "Prepare forms", "Track acknowledgement"],
    clients: ["Private limited companies", "Directors", "Startups", "SMEs"],
    faqs: [
      { question: "Do you handle ROC filing in Bhopal?", answer: "Yes. The firm supports ROC and MCA filing requirements for Bhopal-based and remote clients." },
      { question: "What if a filing deadline is missed?", answer: "The position should be reviewed quickly to understand additional fees, corrective filings, and next steps." }
    ]
  },
  {
    slug: "annual-compliance",
    title: "Annual Compliance",
    category: "CS Services",
    description: "Annual company compliance, board documentation, and statutory filing support.",
    icon: ShieldCheck,
    overview:
      "Annual compliance support that helps companies stay organized through board records, statutory registers, annual filings, and governance routines.",
    benefits: ["Annual filing readiness", "Governance documentation", "Compliance calendar", "Board process support"],
    process: ["Review company status", "Prepare annual checklist", "Draft documents", "Complete filings"],
    clients: ["Private limited companies", "Startups", "LLPs", "SMEs"],
    faqs: [
      { question: "Do all companies need annual compliance?", answer: "Yes. Companies generally have recurring annual filings and statutory records to maintain." },
      { question: "Can annual compliance be planned in advance?", answer: "Yes. A compliance calendar helps avoid rushed documentation and avoidable penalties." }
    ]
  },
  {
    slug: "llp-compliance",
    title: "LLP Compliance",
    category: "CS Services",
    description: "LLP registration, annual filings, agreement support, and compliance maintenance.",
    icon: Scale,
    overview:
      "LLP compliance support for partners who need a lean structure with reliable statutory filing and documentation.",
    benefits: ["LLP registration support", "Annual filing assistance", "Agreement documentation", "Partner change support"],
    process: ["Assess LLP needs", "Prepare partner documents", "Support filings", "Maintain compliance checklist"],
    clients: ["Professional firms", "Consultants", "Small businesses", "Founders"],
    faqs: [
      { question: "Do you support LLP registration?", answer: "Yes. LLP registration and related documentation can be handled." },
      { question: "Are LLPs required to file annually?", answer: "Yes. LLPs have annual filing and record maintenance obligations." }
    ]
  },
  {
    slug: "secretarial-compliance",
    title: "Secretarial Compliance",
    category: "CS Services",
    description: "Secretarial records, statutory registers, board matters, and governance documentation.",
    icon: BookOpenText,
    overview:
      "Secretarial compliance support that brings structure to board records, statutory registers, resolutions, and governance documents.",
    benefits: ["Governance clarity", "Better board records", "Statutory register support", "Transaction documentation"],
    process: ["Review records", "Prepare missing documents", "Maintain statutory registers", "Support board actions"],
    clients: ["Private limited companies", "Board-managed businesses", "Startups", "Investor-backed ventures"],
    faqs: [
      { question: "Do startups need secretarial compliance?", answer: "Yes. Strong records make investor, lender, and due diligence conversations easier." },
      { question: "Can you review existing registers?", answer: "Yes. Existing records can be reviewed and organized where needed." }
    ]
  },
  {
    slug: "board-meeting-support",
    title: "Board Meeting Support",
    category: "CS Services",
    description: "Agenda, notice, resolutions, minutes, and governance support for board actions.",
    icon: UsersRound,
    overview:
      "Board meeting support for companies that want well-drafted documents and a professional governance rhythm.",
    benefits: ["Clear agendas", "Professional minutes", "Resolution drafting", "Governance discipline"],
    process: ["Understand board action", "Draft documents", "Support meeting records", "Maintain final documentation"],
    clients: ["Private limited companies", "Founder-led companies", "SMEs", "Growing businesses"],
    faqs: [
      { question: "Can you draft board resolutions?", answer: "Yes. The firm can support notices, agendas, resolutions, and minutes." },
      { question: "Is board documentation important for small companies?", answer: "Yes. Good board records protect the company during financing, due diligence, and statutory reviews." }
    ]
  },
  {
    slug: "compliance-health-check",
    title: "Compliance Health Check",
    category: "CS Services",
    description: "A focused review of company records, filings, and compliance risk areas.",
    icon: BadgeCheck,
    overview:
      "A practical compliance review for founders and management teams who want to understand gaps before they become penalties, delays, or diligence issues.",
    benefits: ["Gap identification", "Priority action plan", "Reduced compliance risk", "Better investor readiness"],
    process: ["Collect records", "Check filings", "Review governance documents", "Deliver action list"],
    clients: ["Startups", "LLPs", "Private limited companies", "Investor-backed businesses"],
    faqs: [
      { question: "When should a company do a health check?", answer: "Before fundraising, lender review, ownership changes, annual filings, or when records have not been reviewed recently." },
      { question: "Is this a full audit?", answer: "No. It is a focused compliance review intended to identify visible gaps and next steps." }
    ]
  }
];

export const whyChoose = [
  { title: "Professional Expertise", description: "CA and CS aligned advisory for financial, tax, company law, and governance needs.", icon: BriefcaseBusiness },
  { title: "Transparent Communication", description: "Clear status, practical explanations, and timely reminders without unnecessary complexity.", icon: MessagesSquare },
  { title: "Dedicated Advisory", description: "A long-term view of client relationships, not one-time filing transactions.", icon: ShieldCheck },
  { title: "Compliance Accuracy", description: "Structured documentation and careful review for filings that deserve precision.", icon: ClipboardCheck },
  { title: "Startup-Friendly Approach", description: "Guidance for founders who need speed, clarity, and dependable compliance discipline.", icon: Sparkles },
  { title: "Long-Term Support", description: "Advisory that scales from incorporation to annual compliance and governance maturity.", icon: LineChart }
];

export const faqItems = [
  { question: "What ROC filings does a private limited company need?", answer: "Companies usually need recurring annual filings, event-based filings for specific changes, and proper maintenance of board and statutory records." },
  { question: "Can you help with GST registration in Bhopal?", answer: "Yes. The firm supports GST registration, return filing, reconciliation, and compliance guidance for Bhopal-based businesses." },
  { question: "How long does company incorporation take?", answer: "Timelines depend on document readiness, name approval, and government processing. The firm helps prepare documents correctly to keep the process efficient." },
  { question: "Do LLPs need annual compliance?", answer: "Yes. LLPs have annual filings and record requirements that should be tracked through a compliance calendar." },
  { question: "Can you remind clients about compliance deadlines?", answer: "Yes. Ongoing advisory can include filing calendars and reminders for statutory due dates." },
  { question: "Do you support both CA and CS work?", answer: "Yes. The website positions the firm across taxation, financial compliance, ROC filings, incorporation, LLP compliance, and governance advisory." }
];

export const testimonials = [
  {
    quote:
      "The team helped us bring our company records, ROC filings, and GST process into one clear compliance rhythm. The guidance was practical and calm.",
    name: "Founder",
    role: "Bhopal-based technology startup"
  },
  {
    quote:
      "We needed support beyond basic filing. Their approach gave us better documentation and clearer visibility before annual compliance season.",
    name: "Managing Partner",
    role: "Professional services LLP"
  },
  {
    quote:
      "The communication was structured and business-focused. It felt like working with an advisory partner, not just a form-filing vendor.",
    name: "Director",
    role: "Private limited company"
  }
];

export const industries = [
  { title: "Startups", description: "Incorporation, founder documentation, compliance calendars, GST, and investor-readiness support." },
  { title: "Retail Businesses", description: "GST registration, return support, accounting review, and practical tax guidance." },
  { title: "Manufacturing", description: "Financial compliance, records review, GST discipline, audit support, and statutory documentation." },
  { title: "E-commerce", description: "GST guidance, reconciliation support, entity setup, and recurring compliance tracking." },
  { title: "Service Businesses", description: "Taxation advisory, bookkeeping structure, annual compliance, and business documentation." },
  { title: "Professional Firms", description: "LLP registration, agreement support, tax compliance, and ongoing reporting discipline." }
];

export const posts = [
  {
    slug: "roc-filing-checklist-private-limited-company",
    title: "ROC Filing Checklist for Private Limited Companies",
    excerpt: "A practical founder-focused checklist for keeping annual ROC compliance organized.",
    category: "ROC Compliance",
    readTime: "5 min read",
    body: [
      "ROC compliance is easier when the company maintains records throughout the year rather than collecting documents at the last moment.",
      "A practical checklist includes board records, financial statements, annual return details, shareholder information, director disclosures, and filing status tracking.",
      "Founder-led companies should also keep event-based changes documented, especially director changes, share allotments, registered office changes, and major board approvals."
    ]
  },
  {
    slug: "gst-registration-for-startups-in-bhopal",
    title: "GST Registration for Startups in Bhopal",
    excerpt: "When GST registration becomes relevant and what founders should prepare before applying.",
    category: "GST",
    readTime: "4 min read",
    body: [
      "GST registration depends on business activity, turnover, supply type, and operating model. Startups should evaluate applicability before invoices begin moving at scale.",
      "Basic preparation includes PAN, address proof, bank details, business constitution documents, and clarity on goods or services supplied.",
      "A clean GST setup helps reduce return filing confusion and keeps reconciliations simpler as the business grows."
    ]
  },
  {
    slug: "llp-vs-private-limited-for-founders",
    title: "LLP vs Private Limited: A Compliance View for Founders",
    excerpt: "A governance-first comparison for founders choosing between LLP and private limited structures.",
    category: "Startup Registration",
    readTime: "6 min read",
    body: [
      "The right entity structure depends on ownership plans, funding expectations, governance needs, and compliance appetite.",
      "Private limited companies are often preferred for investor-backed ventures, while LLPs can suit lean professional or partnership-led businesses.",
      "Founders should make this choice with a long-term view because changing the structure later can create cost, documentation, and tax complexity."
    ]
  },
  {
    slug: "annual-compliance-calendar-for-startups",
    title: "Annual Compliance Calendar for Startups",
    excerpt: "How startups can avoid rushed filings by setting a simple annual compliance rhythm.",
    category: "Annual Compliance",
    readTime: "5 min read",
    body: [
      "A compliance calendar turns statutory obligations into predictable management tasks.",
      "Startups should track board meetings, annual filings, GST returns, tax payments, accounting closures, and document renewals.",
      "The goal is not bureaucracy. The goal is making the business easier to run, finance, audit, and scale."
    ]
  }
];
