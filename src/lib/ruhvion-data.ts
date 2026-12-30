export type DivisionId = "holdings" | "systems" | "growth";

export type ServiceIconKey =
  | "building"
  | "shield"
  | "handshake"
  | "landmark"
  | "compass"
  | "code"
  | "wrench"
  | "layout"
  | "kanban"
  | "barChart"
  | "search"
  | "megaphone"
  | "palette"
  | "film"
  | "share2"
  | "messageSquare"
  | "layers"
  | "cpu";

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
  icon: ServiceIconKey;
  image: string;
}

export interface FocusSector {
  title: string;
  detail: string;
  icon: ServiceIconKey;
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
  focusSectors?: FocusSector[];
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
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ruhviongroups.com",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "971566582382",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "management@ruhviongroups.com",
  responseSla: "Within 4 business hours",
  socialLinks: [
    "https://www.facebook.com/people/Ruhvion-Groups/61597096326640",
    "https://www.instagram.com/ruhvion_groups",
    "https://x.com/Ruhvion_Groups",
  ],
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
    meaning: "Interfaces, UI/UX, and governance built around human clarity rather than noise.",
    division: "Tech & Systems",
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
    meaning: "Software engineering, data analysis, and Modern SEO / Search Every Optimization.",
    division: "Tech & Systems",
  },
  {
    code: "ON",
    word: "Operational Networks",
    meaning: "Connected media promotion, creative production, and resilient distribution.",
    division: "Media & Marketing",
  },
];

export const DIVISIONS: DivisionDetail[] = [
  {
    id: "holdings",
    index: "01",
    slug: "/holdings",
    name: "Ruhvion Holdings",
    shortTitle: "Holdings",
    subtitle: "International Holding Group · Strategy, Governance & Ownership",
    headline: "Building Businesses. Connecting Opportunities. Creating Lasting Value.",
    summary:
      "Ruhvion Holdings brings together business interests, entrepreneurial initiatives, and specialised operating companies under a unified corporate vision.",
    directAnswer:
      "Ruhvion Holdings is the parent corporate division of RUHVION Groups, focused on strategic business ownership, corporate governance, cross-border partnerships, and long-term value creation across its operating verticals.",
    mandate:
      "Driven by vision. Connected through opportunity. Built for lasting value.",
    image: "/images/holdings-group-overview.svg",
    imageAlt: "A parent group connecting distinct technology, media, and investment businesses",
    deliverables: [
      "Corporate strategy, venture formation & equity structuring",
      "Group-level governance, accountability & operational oversight",
      "Cross-border strategic partnerships & sustainable value creation",
    ],
    engagementModel: "Corporate Partnership / Joint Venture / Governance Mandate",
    focusSectors: [
      {
        title: "Technology & Digital Innovation",
        detail: "Software engineering, UI/UX, applied data systems, and Modern SEO infrastructure.",
        icon: "cpu",
      },
      {
        title: "Business & Enterprise Services",
        detail: "Operational frameworks, Agile delivery governance, and commercial workflows.",
        icon: "building",
      },
      {
        title: "Marketing & Communications",
        detail: "Media promotion, brand design, editorial production, and social distribution.",
        icon: "layers",
      },
      {
        title: "Investments & Strategic Ventures",
        detail: "Joint ventures, equity partnerships, and long-horizon asset stewardship.",
        icon: "landmark",
      },
    ],
    scopeMatrix: [
      {
        capability: "Venture Architecture",
        deliverable: "Entity structuring, cap table design, and operating charters",
        engagement: "Co-founding / Majority",
        cadence: "4 to 8 weeks",
        icon: "building",
        image: "/images/holdings-venture-architecture.svg",
      },
      {
        capability: "Operational Governance",
        deliverable: "Shared finance, legal, and systems oversight across portfolio",
        engagement: "Portfolio Mandate",
        cadence: "Ongoing",
        icon: "shield",
        image: "/images/holdings-governance.svg",
      },
      {
        capability: "Strategic Partnerships",
        deliverable: "Commercial alliances, licensing, and market entry frameworks",
        engagement: "Joint Venture",
        cadence: "Quarterly",
        icon: "handshake",
        image: "/images/holdings-partnerships.svg",
      },
      {
        capability: "Asset Stewardship",
        deliverable: "IP consolidation, brand protection, and capital deployment",
        engagement: "Holdings Level",
        cadence: "Annual / Continuous",
        icon: "landmark",
        image: "/images/holdings-asset-stewardship.svg",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Identify Opportunities & Partnerships",
        detail: "Evaluate meaningful business opportunities, unit economics, and strategic partnerships before committing group oversight.",
      },
      {
        step: "02",
        title: "Strengthen Capabilities & Governance",
        detail: "Connect each operating business to shared corporate governance, accountability, and specialist engineering or media capabilities.",
      },
      {
        step: "03",
        title: "Pursue Sustainable Growth",
        detail: "Encourage operational excellence, quarterly reporting discipline, and long-term organisational value creation.",
      },
    ],
    faqs: [
      {
        question: "How does Ruhvion Holdings differ from the operating divisions?",
        answer:
          "Ruhvion Holdings provides parent-level strategic direction, corporate oversight, and governance, while individual operating divisions manage day-to-day technology, engineering, and media execution.",
      },
      {
        question: "Does Ruhvion Holdings partner with external founders and organisations?",
        answer:
          "Yes. We welcome conversations with entrepreneurs, investors, and strategic partners who share our focus on responsible governance and long-term value creation.",
      },
      {
        question: "Where does Ruhvion Holdings operate?",
        answer:
          "Ruhvion Groups connects regional capabilities and cross-border business opportunities across the United Arab Emirates and India.",
      },
    ],
  },
  {
    id: "systems",
    index: "02",
    slug: "/systems",
    name: "Tech, Engineering & Modern SEO",
    shortTitle: "Tech & Systems",
    subtitle: "Software, UI/UX, Agile Delivery, Data & Search Every Optimization",
    headline: "Engineering, product design, and search built as one system.",
    summary:
      "Technical consultation, software engineering, problem-solving builds, UI/UX design, Agile/Scrum/Kanban delivery, data analysis, and Modern SEO (Search Every Optimization).",
    directAnswer:
      "RUHVION's Tech & Systems division delivers end-to-end technical consultation, custom software engineering, applied problem-solving, UI/UX design, Agile/Scrum/Kanban management, data analysis, and Modern SEO (Search Every Optimization).",
    mandate:
      "Production-grade software, measurable data clarity, and technical search visibility with zero toy prototypes.",
    image: "/images/systems-overview.svg",
    imageAlt: "A colorful software engineering workspace linking code, product interfaces, and data",
    deliverables: [
      "Tech consultation, software engineering & problem-with-solution builds",
      "UI/UX designing, Agile / Scrum / Kanban management & data analysis",
      "Modern SEO (Search Every Optimization) across search and AI engines",
    ],
    engagementModel: "Dedicated Build Sprint / Technical Consultation / Retainer",
    scopeMatrix: [
      {
        capability: "Tech Consultation",
        deliverable: "Architecture audits, stack selection, build-vs-buy advisory & technical roadmaps",
        engagement: "Advisory / Audit",
        cadence: "1 to 3 weeks",
        icon: "compass",
        image: "/images/tech-consultation.svg",
      },
      {
        capability: "Software Engineering",
        deliverable: "Full-stack SaaS platforms, APIs, auth, billing & cloud/edge infrastructure",
        engagement: "Fixed Scope / Sprint",
        cadence: "6 to 12 weeks",
        icon: "code",
        image: "/images/software-engineering.svg",
      },
      {
        capability: "Problem-with-Solution Tech",
        deliverable: "Targeted engineering fixes for broken workflows, automation gaps & legacy bottlenecks",
        engagement: "Solution Sprint",
        cadence: "2 to 4 weeks",
        icon: "wrench",
        image: "/images/problem-solving-tech.svg",
      },
      {
        capability: "UI/UX Designing",
        deliverable: "Design systems, high-craft product interfaces, wireframes & conversion user flows",
        engagement: "Design Sprint",
        cadence: "2 to 5 weeks",
        icon: "layout",
        image: "/images/ui-ux-design.svg",
      },
      {
        capability: "Agile, Scrum & Kanban Management",
        deliverable: "Sprint planning, backlog architecture, velocity tracking & predictable release cadence",
        engagement: "Delivery Retainer",
        cadence: "Ongoing / Bi-weekly",
        icon: "kanban",
        image: "/images/agile-kanban.svg",
      },
      {
        capability: "Data Analysis",
        deliverable: "Operational dashboards, cohort & funnel metrics, KPI pipelines & reporting clarity",
        engagement: "Analytics Build",
        cadence: "2 to 4 weeks",
        icon: "barChart",
        image: "/images/data-analysis.svg",
      },
      {
        capability: "Modern SEO (Search Every Optimization)",
        deliverable: "Technical SEO, AEO, GEO, AIO, SXO & LLMO - schema graphs, Core Web Vitals & AI discoverability",
        engagement: "Technical Retainer",
        cadence: "Monthly",
        icon: "search",
        image: "/images/modern-seo.svg",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Technical Audit & Problem Definition",
        detail: "Map every workflow bottleneck, data schema, UX friction point, and search crawl gap before writing code.",
      },
      {
        step: "02",
        title: "Agile Build & Design Execution",
        detail: "Ship modular TypeScript/cloud systems, clean UI/UX, and structured Modern SEO under disciplined Scrum or Kanban sprints.",
      },
      {
        step: "03",
        title: "Data Verification & Handover",
        detail: "Validate telemetry, performance, and analytics accuracy in production, then hand over clean source ownership.",
      },
    ],
    faqs: [
      {
        question: "What is Modern SEO (Search Every Optimization)?",
        answer:
          "Modern SEO unifies traditional technical SEO with AEO (Answer Engine Optimization), GEO (Generative Engine Optimization), AIO, SXO, and LLMO under one engineering discipline - ensuring your site is fast, schema-structured, and discoverable across Google and AI answer engines.",
      },
      {
        question: "Why are UI/UX, Agile Management, and Data Analysis in the Tech division?",
        answer:
          "Software fails when design, delivery governance, and data are disconnected from engineering. Keeping UI/UX, Scrum/Kanban delivery, and Data Analysis inside one technical team ensures every release solves the real operational problem.",
      },
      {
        question: "Do clients retain full ownership of custom software and technical deliverables?",
        answer:
          "Yes. For dedicated client builds, all custom repositories, design files, schemas, and deployment configurations are handed over with full intellectual property ownership.",
      },
    ],
  },
  {
    id: "growth",
    index: "03",
    slug: "/growth",
    name: "Media & Marketing",
    shortTitle: "Media & Marketing",
    subtitle: "Media Promotion, Designing, Editing, Social Media & Consultation",
    headline: "Creative execution and promotion built for attention.",
    summary:
      "RUHVION's Media & Marketing division delivers media promotion, brand and campaign designing, video editing, social media management, and marketing consultation.",
    directAnswer:
      "RUHVION's Media & Marketing division executes media promotion, visual designing, video & motion editing, end-to-end social media management, and strategic marketing consultation.",
    mandate:
      "High-craft visual storytelling, disciplined social distribution, and measurable promotional reach.",
    image: "/images/growth-overview.svg",
    imageAlt: "A colorful media studio combining video production, brand design, and social content",
    deliverables: [
      "Media promotion & targeted paid campaign execution",
      "Creative designing, video editing & motion post-production",
      "Social media channel systems & marketing consultation",
    ],
    engagementModel: "Monthly Creative Retainer / Campaign Launch / Consultation",
    scopeMatrix: [
      {
        capability: "Media Promotion",
        deliverable: "Paid social & search promotion, launch amplification, audience targeting & ad spend optimization",
        engagement: "Campaign / Performance",
        cadence: "Continuous",
        icon: "megaphone",
        image: "/images/media-promotion.svg",
      },
      {
        capability: "Designing",
        deliverable: "Brand identity assets, campaign creatives, social templates, pitch decks & print/digital layouts",
        engagement: "Creative Sprint",
        cadence: "Weekly / Monthly",
        icon: "palette",
        image: "/images/brand-design.svg",
      },
      {
        capability: "Editing",
        deliverable: "Short-form reels, commercial video cuts, color grading, motion graphics & audio polish",
        engagement: "Production Retainer",
        cadence: "Weekly Output",
        icon: "film",
        image: "/images/video-editing.svg",
      },
      {
        capability: "Social Media",
        deliverable: "Editorial calendars, platform-native publishing, executive LinkedIn/X growth & community management",
        engagement: "Monthly Retainer",
        cadence: "Daily / Weekly",
        icon: "share2",
        image: "/images/social-media.svg",
      },
      {
        capability: "Marketing Consultation",
        deliverable: "Brand positioning, campaign strategy, messaging frameworks & channel mix advisory",
        engagement: "Advisory / Workshop",
        cadence: "Bi-weekly / Monthly",
        icon: "messageSquare",
        image: "/images/marketing-consultation.svg",
      },
    ],
    methodology: [
      {
        step: "01",
        title: "Brand & Channel Consultation",
        detail: "Audit your current visual identity, audience positioning, and social channels to define a focused creative brief.",
      },
      {
        step: "02",
        title: "Designing & Editing Production",
        detail: "Produce cohesive campaign visuals, edited video assets, and platform-native formats built to stop scrolling.",
      },
      {
        step: "03",
        title: "Social Distribution & Media Promotion",
        detail: "Publish consistently across core channels and amplify winning creatives through targeted media promotion.",
      },
    ],
    faqs: [
      {
        question: "What services are included under Media & Marketing?",
        answer:
          "Media & Marketing covers five focused services: Media Promotion, Designing, Editing (video & motion), Social Media management, and Marketing Consultation. Technical SEO and Search Every Optimization sit within our Tech & Systems division.",
      },
      {
        question: "Can we engage RUHVION just for Editing, Designing, or Consultation?",
        answer:
          "Yes. You can book a focused creative sprint for Designing or Editing, a Marketing Consultation advisory engagement, or a full monthly Social Media + Promotion retainer.",
      },
      {
        question: "How does Media & Marketing work alongside the Tech division?",
        answer:
          "Our creative and promotion output connects cleanly to landing pages, analytics tracking, and Modern SEO built by the Tech & Systems team so attention converts into qualified enquiries.",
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
    divisionLabel: "02 Tech & Systems",
    sector: "B2B Logistics & Dispatch",
    title: "Automated Document Triage, UI/UX & Client Portal SaaS",
    challenge:
      "Operations staff spent over 30 hours weekly re-keying PDF manifests into dispatch tables and answering status requests.",
    execution:
      "Engineered a multi-tenant web portal with clean UI/UX, schema-validated AI extraction, and automated WhatsApp status notifications under Agile sprints.",
    outcome: "Reduced manual manifest entry by 84% while preserving full human review on flagged exceptions.",
  },
  {
    id: "cs-systems-02",
    division: "systems",
    divisionLabel: "02 Tech & Systems",
    sector: "Enterprise Software",
    title: "Modern SEO (Search Every Optimization) & Data Architecture Overhaul",
    challenge:
      "A high-ticket B2B platform ranked poorly for non-branded intent and lacked visibility in AI answer engines.",
    execution:
      "Rebuilt technical information architecture, Core Web Vitals, Organization/Service JSON-LD graphs, and llms.txt indexing.",
    outcome: "Achieved recurring brand citations across major AI answer engines and a 2.4x lift in qualified organic enquiries.",
  },
  {
    id: "cs-growth-01",
    division: "growth",
    divisionLabel: "03 Media & Marketing",
    sector: "Commercial Services",
    title: "Integrated Media Promotion, Video Editing & Social Engine",
    challenge:
      "Inconsistent visual identity and sporadic posting led to low brand recall and high paid acquisition costs.",
    execution:
      "Established a unified design system, weekly short-form video editing pipeline, and targeted media promotion backed by marketing consultation.",
    outcome: "Consistent weekly multi-channel reach with measurably higher qualified inbound enquiries.",
  },
];

export function getDivisionById(id: DivisionId): DivisionDetail {
  return DIVISIONS.find((d) => d.id === id) ?? DIVISIONS[0];
}

export function getCapabilitySlug(capability: string): string {
  return capability
    .replace(/\s*\([^)]*\)/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCapabilityBySlug(
  divisionId: DivisionId,
  slug: string
): { division: DivisionDetail; capability: ScopeRow } | null {
  const division = getDivisionById(divisionId);
  const capability = division.scopeMatrix.find(
    (row) => getCapabilitySlug(row.capability) === slug
  );
  return capability ? { division, capability } : null;
}

export function getCaseStudySlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  return CASE_STUDIES.find((c) => getCaseStudySlug(c.title) === slug) ?? null;
}
