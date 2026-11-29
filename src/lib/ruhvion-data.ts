export type DivisionId = "holdings" | "systems" | "growth";

export interface AcronymItem {
  code: string;
  word: string;
  meaning: string;
  division: string;
}

export interface ScopeRow {
  capability: string;
  deliverable: string;
  engagement: string;
  cadence: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DivisionDetail {
  id: DivisionId;
  index: string;
  slug: string;
  name: string;
  shortTitle: string;
  subtitle: string;
  headline: string;
  summary: string;
  directAnswer: string;
  mandate: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  engagementModel: string;
  scopeMatrix: ScopeRow[];
  methodology: {
    step: string;
    title: string;
    detail: string;
  }[];
  faqs: FaqItem[];
}

export interface CaseStudy {
  id: string;
  division: DivisionId;
  divisionLabel: string;
  sector: string;
  title: string;
  challenge: string;
  execution: string;
  outcome: string;
}

export const SITE_CONFIG = {
  name: "RUHVION",
  tagline:
    "Redefining Utility through Human-Centric Vision, Intelligence & Operational Networks.",
  url: "https://ruhviongroups.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971566582382",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@ruhvion.com",
  responseSla: "Within 4 business hours",
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const ACRONYM_DOCTRINE: AcronymItem[] = [
  {
    code: "R",
    word: "Redefining",
    meaning: "Replacing fragmented legacy workflows with unified operational standards.",
    division: "Ruhvion Holdings",
  },
  {
    code: "U",
    word: "Utility",
    meaning: "Every venture, software system, and campaign is measured by practical usefulness.",
    division: "All Divisions",
  },
  {
    code: "H",
    word: "Human-Centric",
    meaning: "Interfaces and governance built around human clarity rather than algorithmic noise.",
    division: "SaaS, AI & Automation",
  },
  {
    code: "V",
    word: "Vision",
    meaning: "Long-horizon capital allocation and durable market positioning.",
    division: "Ruhvion Holdings",
  },
  {
    code: "I",
    word: "Intelligence",
    meaning: "Applied AI systems, structured data pipelines, and Answer Engine authority.",
    division: "Systems & Growth",
  },
  {
    code: "ON",
    word: "Operational Networks",
    meaning: "Connected distribution, multi-channel visibility, and resilient infrastructure.",
    division: "Media, Marketing, SEO & AEO",
  },
];

export const DIVISIONS: DivisionDetail[] = [
  {
    id: "holdings",
    index: "01",
    slug: "/holdings",
    name: "Ruhvion Holdings",
    shortTitle: "Holdings",
    subtitle: "Major Ventures, Capital & Governance",
    headline: "Stewardship for enduring operating enterprises.",
    summary:
      "Ruhvion Holdings structures, acquires, and governs core ventures across software, digital media, and commercial infrastructure.",
    directAnswer:
      "Ruhvion Holdings is the parent corporate division of RUHVION, responsible for venture formation, strategic capital allocation, executive governance, and cross-border joint ventures.",
    mandate:
      "Long-horizon venture architecture backed by shared operational infrastructure.",
    image: "/images/venture-portfolio.jpg",
    imageAlt:
      "Financial charts and market data displayed across screens beside printed performance graphics",
    deliverables: [
      "Venture formation & equity structuring",
      "Cross-company governance & compliance oversight",
      "Strategic joint ventures & asset acquisitions",
    ],
    engagementModel: "Equity Partnership / Joint Venture / Advisory Mandate",
    scopeMatrix: [
      {
        capability: "Venture Architecture",
        deliverable: "Entity structuring, cap table design, and operating charters",
        engagement: "Co-founding / Majority",
        cadence: "4 to 8 weeks",
      },
      {
        capability: "Operational Governance",
        deliverable: "Shared finance, legal, and systems oversight across portfolio",
        engagement: "Portfolio Mandate",
        cadence: "Ongoing",
      },
      {
        capability: "Strategic Partnerships",
        deliverable: "Commercial alliances, licensing, and market entry frameworks",
        engagement: "Joint Venture",
        cadence: "Quarterly",
      },
      {
        capability: "Asset Stewardship",
        deliverable: "IP consolidation, brand protection, and capital deployment",
        engagement: "Holdings Level",
        cadence: "Annual / Continuous",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Structural Diligence",
        detail: "Evaluate unit economics, defensible utility, and operational bottlenecks before committing capital or governance.",
      },
      {
        step: "02",
        title: "Infrastructure Alignment",
        detail: "Connect the venture to RUHVION's shared software, automation, and distribution rails to compress time to market.",
      },
      {
        step: "03",
        title: "Compounding Governance",
        detail: "Establish quarterly reporting, risk controls, and sustainable leadership cadence without bureaucratic drag.",
      },
    ],
    faqs: [
      {
        question: "What does Ruhvion Holdings focus on?",
        answer:
          "Ruhvion Holdings focuses on building, acquiring, and governing businesses with measurable real-world utility, supported by shared software automation and growth distribution.",
      },
      {
        question: "Does Ruhvion Holdings partner with external founders?",
        answer:
          "Yes. We structure joint ventures and strategic partnerships with operators who bring domain expertise and want shared infrastructure, engineering, and market distribution.",
      },
      {
        question: "How do I propose a partnership or acquisition to Ruhvion Holdings?",
        answer:
          "Use the WhatsApp Direct Desk or Mail Brief below with 'Ruhvion Holdings' selected, outlining your sector, current traction, and proposed structure.",
      },
    ],
  },
  {
    id: "systems",
    index: "02",
    slug: "/systems",
    name: "SaaS, AI & Automation",
    shortTitle: "Systems",
    subtitle: "Software Platforms, AI Agents & Workflows",
    headline: "Software and intelligence built for real operations.",
    summary:
      "We architect custom SaaS products, autonomous AI workflows, and internal automation pipelines that eliminate manual operational friction.",
    directAnswer:
      "RUHVION's SaaS, AI & Automation division designs and ships multi-tenant software platforms, production AI agents, and API-driven workflow automation for commercial teams.",
    mandate:
      "Production-grade software and deterministic AI pipelines with zero toy prototypes.",
    image: "/images/saas-ai-card.svg",
    imageAlt:
      "A software platform interface with connected workflow steps and a central AI automation node",
    deliverables: [
      "Custom multi-tenant SaaS platforms & client portals",
      "Applied AI agents, RAG pipelines & document intelligence",
      "End-to-end CRM, ERP & operational workflow automation",
    ],
    engagementModel: "Dedicated Build Sprint / Retainer Engineering",
    scopeMatrix: [
      {
        capability: "Custom SaaS Engineering",
        deliverable: "Full-stack web platforms, auth, billing, and role-based dashboards",
        engagement: "Fixed Scope / Sprint",
        cadence: "6 to 12 weeks",
      },
      {
        capability: "AI Agents & Copilots",
        deliverable: "Schema-enforced LLM workflows, knowledge retrieval, and eval harnesses",
        engagement: "Build + Eval",
        cadence: "3 to 6 weeks",
      },
      {
        capability: "Operational Automation",
        deliverable: "Webhook orchestration, WhatsApp/Mail routing, and database sync",
        engagement: "Workflow Sprint",
        cadence: "2 to 4 weeks",
      },
      {
        capability: "Systems Integration",
        deliverable: "Custom APIs, legacy data migration, and telemetry monitoring",
        engagement: "Retainer",
        cadence: "Monthly",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Workflow Audit & Spec",
        detail: "Map every manual handoff, data schema, and failure mode before writing a single line of application code.",
      },
      {
        step: "02",
        title: "Architecture & Build",
        detail: "Ship modular TypeScript systems, ACID-backed databases, and deterministic AI steps with clear observability.",
      },
      {
        step: "03",
        title: "Verification & Handover",
        detail: "Run load, security, and edge-case checks in production, then hand over clean documentation and source ownership.",
      },
    ],
    faqs: [
      {
        question: "Do clients retain full ownership of custom SaaS and automation code?",
        answer:
          "Yes. For dedicated client builds, all custom repositories, schemas, and deployment configurations are handed over with full intellectual property ownership.",
      },
      {
        question: "How does RUHVION prevent AI hallucinations in business workflows?",
        answer:
          "We enforce strict schema validation (JSON/Zod), grounded retrieval with source citations, and deterministic fallback paths rather than relying on unguarded free-text prompts.",
      },
      {
        question: "Can you automate existing tools without replacing our whole stack?",
        answer:
          "Yes. Most automation engagements connect your existing CRM, accounting, WhatsApp, and email infrastructure through reliable APIs and background queues.",
      },
    ],
  },
  {
    id: "growth",
    index: "03",
    slug: "/growth",
    name: "Media, Marketing, SEO & AEO",
    shortTitle: "Growth",
    subtitle: "Social Media, Promotions, SEO, AEO, GEO, AIO, SXO & LLMO",
    headline: "Visibility engineered for search and answer engines.",
    summary:
      "RUHVION combines social media, paid campaigns, technical SEO, and search experience improvements to help businesses improve their digital visibility.",
    directAnswer:
      "RUHVION's Growth division combines Search Engine Optimization (SEO), Answer Engine Optimization (AEO), Generative Engine Optimization (GEO), AI Optimization (AIO), Search Experience Optimization (SXO), and Large Language Model Optimization (LLMO) with social media and paid campaigns.",
    mandate:
      "Compounding organic authority across Google, social feeds, ChatGPT, Gemini, and Perplexity.",
    image: "/images/digital-analytics.jpg",
    imageAlt:
      "Laptop screen showing social media performance metrics and analytics charts",
    deliverables: [
      "Technical SEO, site architecture & schema graphs",
      "SEO, AEO, GEO, AIO & LLMO content and technical foundations",
      "Social media systems & high-intent promotional campaigns",
    ],
    engagementModel: "Monthly Growth Retainer / Launch Campaign",
    scopeMatrix: [
      {
        capability: "SEO & Search Architecture",
        deliverable: "Core Web Vitals, internal linking, programmatic pages & crawl health",
        engagement: "Retainer / Audit",
        cadence: "Monthly",
      },
      {
        capability: "AEO, GEO, AIO & LLMO",
        deliverable: "Structured data, clear answer content, entity consistency & AI visibility monitoring",
        engagement: "Specialized Sprint",
        cadence: "4 to 8 weeks",
      },
      {
        capability: "Social Media Engines",
        deliverable: "Editorial calendars, short-form production & executive LinkedIn/X positioning",
        engagement: "Monthly Retainer",
        cadence: "Weekly Output",
      },
      {
        capability: "Promotions & Paid Media",
        deliverable: "Search, social ad creative, landing page SXO & conversion attribution",
        engagement: "Performance",
        cadence: "Continuous",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Search & Citation Baseline",
        detail: "Audit how search crawlers and major AI answer engines currently interpret, rank, or omit your brand entity.",
      },
      {
        step: "02",
        title: "Entity & Content Structuring",
        detail: "Deploy clean schema graphs, answer-first editorial pages, and consistent social distribution tailored to buyer intent.",
      },
      {
        step: "03",
        title: "SXO & Conversion Loop",
        detail: "Optimize landing speed, clarity, and WhatsApp/Mail enquiry paths so increased traffic converts into qualified conversations.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between SEO, AEO, and GEO?",
        answer:
          "SEO improves a site's eligibility and relevance in traditional search. AEO (Answer Engine Optimization) makes useful answers easier to understand, while GEO (Generative Engine Optimization) focuses on clear, consistent information that generative systems can interpret. Outcomes depend on each platform's systems.",
      },
      {
        question: "Why does LLMO matter for modern businesses?",
        answer:
          "LLMO (Large Language Model Optimization) is the practice of making a brand's public information clear, consistent, and machine-readable. It can support understanding by language models, but cannot guarantee inclusion or recommendations.",
      },
      {
        question: "What do AIO and SXO mean?",
        answer:
          "AIO (AI Optimization) improves how clearly a business and its information are represented across AI-driven discovery surfaces. SXO (Search Experience Optimization) combines search visibility with a useful, accessible page experience that helps visitors find and act on information.",
      },
      {
        question: "Do you handle both organic social media and paid promotions?",
        answer:
          "Yes. We align organic editorial presence with targeted promotional campaigns and conversion-focused landing pages under one unified reporting cadence.",
      },
    ],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-holdings-01",
    division: "holdings",
    divisionLabel: "01 Holdings",
    sector: "Multi-Entity Operations",
    title: "Shared Operational Spine for Three Regional Service Ventures",
    challenge:
      "Three sister companies operated on disconnected spreadsheets, separate billing vendors, and inconsistent brand governance.",
    execution:
      "Consolidated governance under a unified holdings charter, standardized financial reporting, and deployed shared digital intake rails.",
    outcome: "Unified weekly executive visibility across all three entities with zero duplicated vendor overhead.",
  },
  {
    id: "cs-systems-01",
    division: "systems",
    divisionLabel: "02 Systems",
    sector: "B2B Logistics & Dispatch",
    title: "Automated Document Triage & Client Portal SaaS",
    challenge:
      "Operations staff spent over 30 hours weekly re-keying PDF manifests into dispatch tables and answering status requests.",
    execution:
      "Engineered a multi-tenant web portal with schema-validated AI extraction and automated WhatsApp status notifications.",
    outcome: "Reduced manual manifest entry by 84% while preserving full human review on flagged exceptions.",
  },
  {
    id: "cs-systems-02",
    division: "systems",
    divisionLabel: "02 Systems",
    sector: "Professional Services",
    title: "Dual-Channel Lead Routing & CRM Qualification Pipeline",
    challenge:
      "Inbound email and messaging enquiries were lost between personal phones and unmonitored inboxes.",
    execution:
      "Built an automated intake router that classifies intent, logs structured briefs, and triggers instant WhatsApp and Mail acknowledgements.",
    outcome: "First-response latency dropped from 18 hours to under 15 minutes.",
  },
  {
    id: "cs-growth-01",
    division: "growth",
    divisionLabel: "03 Growth",
    sector: "Enterprise Software",
    title: "Technical SEO, AEO & llms.txt Architecture Overhaul",
    challenge:
      "A high-ticket B2B platform ranked poorly for non-branded intent and was invisible in AI assistant vendor comparisons.",
    execution:
      "Rebuilt information architecture around direct-answer documentation, Organization/Service JSON-LD graphs, and llms.txt indexing.",
    outcome: "Achieved recurring brand citations across major AI answer engines and a 2.4x lift in qualified organic enquiries.",
  },
];

export function getDivisionById(id: DivisionId): DivisionDetail {
  return DIVISIONS.find((d) => d.id === id) ?? DIVISIONS[0];
}
