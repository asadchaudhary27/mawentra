export type ArchitectureSlide = {
  id: string;
  code: string;
  label: string;
  title: string;
  summary: string;
  systems: string[];
  metricLabel: string;
  metricValue: string;
  steps: string[];
};

export type CapabilityCard = {
  id: string;
  index: string;
  tag: string;
  title: string;
  summary: string;
  details: string;
};

export type UseCaseCategory =
  | "ALL"
  | "TECH & AI"
  | "DESIGN & GROWTH"
  | "BUSINESS & OPS";

export type UseCaseItem = {
  id: string;
  index: string;
  category: Exclude<UseCaseCategory, "ALL">;
  title: string;
  summary: string;
  details: string;
  inverted?: boolean;
};

export const ARCHITECTURE_SLIDES: ArchitectureSlide[] = [
  {
    id: "find",
    code: "STAGE 01 / 03",
    label: "FIND",
    title: "AI-POWERED EXPERT DISCOVERY",
    summary:
      "Describe your project scope and technical requirements. Mawentra's matching engine evaluates verified experience, domain fit, and availability in seconds.",
    systems: ["AI MATCHING", "SKILL VERIFICATION", "EXPERIENCE GRAPH"],
    metricLabel: "MATCH SPEED",
    metricValue: "< 60S",
    steps: [
      "Parse role requirements, domain stack, and budget constraints automatically",
      "Rank independent consultants by proven project outcomes and skill depth",
      "Surface a focused shortlist ready for side-by-side comparison",
    ],
  },
  {
    id: "hire",
    code: "STAGE 02 / 03",
    label: "HIRE",
    title: "EVALUATE, INTERVIEW & CONTRACT",
    summary:
      "Compare skills and experience across candidates, schedule interviews directly on the platform, and finalize compliant engagement contracts effortlessly.",
    systems: ["SKILL COMPARE", "INTERVIEW SCHEDULER", "SMART CONTRACTS"],
    metricLabel: "HIRING RELIABILITY",
    metricValue: "98.6%",
    steps: [
      "Compare portfolios, technical assessments, and hourly or milestone rates",
      "Coordinate calendar-synced interviews with instant team feedback notes",
      "Execute standardized NDAs, SOWs, and IP assignment agreements in one click",
    ],
  },
  {
    id: "collaborate",
    code: "STAGE 03 / 03",
    label: "COLLABORATE",
    title: "PROJECT DELIVERY & PAYMENTS",
    summary:
      "Manage active engagements, track deliverables, and automate milestone or recurring payments globally with full transparency from kickoff to completion.",
    systems: ["PROJECT WORKSPACE", "MILESTONE TRACKING", "GLOBAL PAYOUTS"],
    metricLabel: "ON-TIME DELIVERY",
    metricValue: "99.2%",
    steps: [
      "Track deliverables, timelines, and consultant updates in one workspace",
      "Approve verified milestones with transparent time and budget reporting",
      "Settle invoices and global consultant payouts securely on schedule",
    ],
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: "matching",
    index: "01",
    tag: "FIND",
    title: "INTELLIGENT AI MATCHING",
    summary:
      "Go beyond keyword resumes — evaluate real domain experience, technical depth, and project fit automatically.",
    details:
      "Mawentra scores specialist profiles against your exact brief so businesses connect with qualified independent experts faster.",
  },
  {
    id: "evaluation",
    index: "02",
    tag: "HIRE",
    title: "COMPARE & SCHEDULE INTERVIEWS",
    summary:
      "Review skills side by side, coordinate interviews in-app, and lock contracts without switching tools.",
    details:
      "Structured comparison cards highlight verified credentials, rates, and timezone overlap before you book an interview.",
  },
  {
    id: "payments",
    index: "03",
    tag: "COLLABORATE",
    title: "PROJECTS, CONTRACTS & PAYMENTS",
    summary:
      "Run active consultant projects, manage signed agreements, and handle global payouts from a single unified desk.",
    details:
      "Automated milestone approvals, consolidated billing, and compliant international contractor settlements built in.",
  },
];

export const USE_CASE_CATEGORIES: UseCaseCategory[] = [
  "ALL",
  "TECH & AI",
  "DESIGN & GROWTH",
  "BUSINESS & OPS",
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: "software-developers",
    index: "01",
    category: "TECH & AI",
    title: "SOFTWARE DEVELOPERS",
    summary:
      "Full-stack, backend, mobile, and cloud engineers vetted for production architecture and rapid delivery.",
    details:
      "Match with specialists across TypeScript, Next.js, Python, Go, distributed APIs, and scalable cloud systems.",
  },
  {
    id: "ai-engineers",
    index: "02",
    category: "TECH & AI",
    title: "AI ENGINEERS",
    summary:
      "Applied ML, LLM workflow, RAG, and automation specialists who turn AI capabilities into reliable business tools.",
    details:
      "Deploy model evaluation pipelines, domain-tuned agents, and enterprise AI integrations tailored to your stack.",
    inverted: true,
  },
  {
    id: "ui-ux-designers",
    index: "03",
    category: "DESIGN & GROWTH",
    title: "UI/UX DESIGNERS",
    summary:
      "Product designers and design-system architects crafting intuitive interfaces, prototypes, and brand experiences.",
    details:
      "Covers user research, interactive Figma systems, responsive web apps, and accessibility-audited flows.",
  },
  {
    id: "digital-marketers",
    index: "04",
    category: "DESIGN & GROWTH",
    title: "DIGITAL MARKETERS",
    summary:
      "Performance growth, SEO, paid acquisition, and demand-generation experts focused on measurable pipeline.",
    details:
      "Launch full-funnel campaigns, conversion experiments, and attribution reporting with transparent ROI tracking.",
  },
  {
    id: "business-consultants",
    index: "05",
    category: "BUSINESS & OPS",
    title: "BUSINESS CONSULTANTS",
    summary:
      "Strategic operators advising on market expansion, pricing models, unit economics, and operational scale.",
    details:
      "Engage seasoned independent advisors on flexible retainers or scoped transformation sprints.",
  },
  {
    id: "hr-professionals",
    index: "06",
    category: "BUSINESS & OPS",
    title: "HR PROFESSIONALS",
    summary:
      "People ops, talent acquisition, compensation design, and organizational compliance consultants.",
    details:
      "Build hiring playbooks, onboarding systems, and global contractor policies tailored to growing teams.",
  },
  {
    id: "accountants",
    index: "07",
    category: "BUSINESS & OPS",
    title: "ACCOUNTANTS",
    summary:
      "Certified accounting, bookkeeping, tax readiness, and financial reporting specialists for clean books.",
    details:
      "Handle monthly close, audit preparation, cash-flow forecasting, and multi-entity reconciliations reliably.",
  },
  {
    id: "it-specialists",
    index: "08",
    category: "TECH & AI",
    title: "IT SPECIALISTS",
    summary:
      "Infrastructure, security hardening, DevOps, and enterprise IT support consultants keeping systems resilient.",
    details:
      "Covers cloud security audits, identity management, CI/CD automation, and zero-downtime migrations.",
  },
];
