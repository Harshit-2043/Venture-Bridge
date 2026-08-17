// Central service architecture for VentureBridge.
// Every category page, homepage section, and service listing reads from here
// so new services can be added without touching UI components.

export const CATEGORY_ORDER = ["start", "manage", "scale"];

export const CATEGORIES = {
  start: {
    slug: "start",
    number: "01",
    label: "Start",
    navLabel: "Start",
    fullLabel: "Start a Business",
    accentHex: "#0B38E9",
    eyebrow: "Idea to Entity",
    heading: "Start a Business",
    tagline: "Turn an idea into a properly structured, compliant business.",
    description:
      "From choosing the right structure to your first registrations, we handle the paperwork so you can focus on building. Every filing done right the first time.",
    services: [
      { slug: "company-incorporation", name: "Company Incorporation", detail: "End-to-end incorporation with the Ministry of Corporate Affairs — name approval, DIN/DSC, MOA/AOA and your Certificate of Incorporation." },
      { slug: "private-limited-company", name: "Private Limited Company", detail: "The most funding-friendly structure for founders planning to raise capital or bring on co-founders." },
      { slug: "llp-registration", name: "LLP Registration", detail: "Limited liability with partnership flexibility — suited to professional and services businesses." },
      { slug: "opc-registration", name: "OPC Registration", detail: "One Person Company setup for solo founders who want limited liability without a co-founder." },
      { slug: "partnership-registration", name: "Partnership Registration", detail: "Simple, low-cost registration for businesses run by two or more partners." },
      { slug: "sole-proprietorship", name: "Sole Proprietorship", detail: "The fastest way to start trading under your own name with minimal formality." },
      { slug: "foreign-subsidiary", name: "Foreign Subsidiary", detail: "Set up an Indian subsidiary for an overseas parent company, fully compliant with FEMA and RBI norms." },
      { slug: "section-8-company", name: "Section 8 Company", detail: "Non-profit company registration for charitable, educational or social ventures." },
      { slug: "gst-registration", name: "GST Registration", detail: "GSTIN registration so you can invoice, claim input credit and trade across states from day one." },
      { slug: "startup-india-recognition", name: "Startup India Recognition", detail: "DPIIT recognition unlocking tax exemptions, easier compliance and startup-specific benefits." },
      { slug: "msme-registration", name: "MSME Registration", detail: "Udyam registration for collateral-free loans, subsidies and delayed-payment protection." },
      { slug: "pf-esic-registration", name: "PF / ESIC Registration", detail: "Statutory employee benefit registrations required once you start hiring." },
      { slug: "shop-establishment-registration", name: "Shop & Establishment Registration", detail: "The local licence every commercial establishment needs to legally operate." },
      { slug: "professional-tax", name: "Professional Tax", detail: "State-level registration and ongoing compliance for professional tax obligations." },
      { slug: "fssai-registration", name: "FSSAI Registration", detail: "Food safety licensing for any business that manufactures, stores or sells food." },
      { slug: "import-export-code", name: "Import Export Code", detail: "IEC registration required to legally import or export goods and services." },
      { slug: "trademark-registration", name: "Trademark Registration", detail: "Protect your brand name, logo and identity before someone else does." },
    ],
  },
  manage: {
    slug: "manage",
    number: "02",
    label: "Manage",
    navLabel: "Manage",
    fullLabel: "Manage a Business",
    accentHex: "#0F172A",
    eyebrow: "Operational Health",
    heading: "Manage a Business",
    tagline: "Keep the business financially, legally and operationally sound.",
    description:
      "Books that reconcile, filings that are never late, contracts that hold up — the operational backbone that lets you run the business instead of chasing it.",
    services: [
      { slug: "accounting-bookkeeping", name: "Accounting & Bookkeeping", detail: "Monthly books maintained in real time, so your financials are audit-ready whenever you need them." },
      { slug: "taxation", name: "Taxation", detail: "Proactive tax planning and filing across corporate, GST and personal obligations." },
      { slug: "tds-withholding-tax", name: "TDS / Withholding Tax", detail: "Quarterly TDS return filing and Form 16/16A issuance, accurate and on time." },
      { slug: "income-tax-returns", name: "Income Tax Returns", detail: "Business and founder ITR filing aligned with your books, minimising liability within the law." },
      { slug: "gst-indirect-taxes", name: "GST / Indirect Taxes", detail: "Monthly and quarterly GST return filing plus reconciliation and notice handling." },
      { slug: "secretarial-roc-compliance", name: "Secretarial & ROC Compliance", detail: "Annual returns, board resolutions and statutory filings with the Registrar of Companies." },
      { slug: "esop-corporate-compliance", name: "ESOP / Corporate Compliance", detail: "ESOP pool structuring, vesting schedules and the compliance that keeps grants enforceable." },
      { slug: "legal-drafting", name: "Legal Drafting", detail: "Commercial contracts and policies drafted to protect the business, not just to exist." },
      { slug: "founder-agreements", name: "Founder / Co-founder Agreements", detail: "Equity split, vesting, roles and exit terms — agreed before they become disputes." },
      { slug: "employment-contracts", name: "Employment Contracts", detail: "Offer letters, employment agreements and policies that stand up when it matters." },
      { slug: "share-purchase-agreements", name: "Share Purchase Agreements", detail: "SPA drafting and negotiation support for share transfers and investment rounds." },
      { slug: "virtual-cfo", name: "Virtual CFO", detail: "Ongoing financial strategy, cash-flow planning and investor-ready reporting without a full-time CFO's cost." },
      { slug: "litigation-support", name: "Litigation Support", detail: "Coordination and documentation support for tax, corporate and commercial disputes." },
      { slug: "international-trade", name: "International Trade", detail: "Cross-border structuring, FEMA compliance and trade documentation support." },
      { slug: "compliance-training", name: "Compliance Training", detail: "Team-level training so compliance becomes a habit, not a fire drill." },
    ],
  },
  scale: {
    slug: "scale",
    number: "03",
    label: "Scale",
    navLabel: "Scale",
    fullLabel: "Scale a Business",
    accentHex: "#0B38E9",
    eyebrow: "The Next Level",
    heading: "Scale a Business",
    tagline: "Move the business toward its next stage of growth.",
    description:
      "Capital, structure and strategy for businesses ready to grow — fundraising, valuation, diligence and the advisory that gets a deal from term sheet to close.",
    services: [
      { slug: "startup-fundraising", name: "Startup Fundraising", detail: "End-to-end fundraise support — investor targeting, process management and negotiation." },
      { slug: "valuation-advisory", name: "Valuation Advisory", detail: "Defensible valuations for fundraising, ESOPs, M&A and statutory purposes." },
      { slug: "due-diligence", name: "Due Diligence", detail: "Financial, tax and legal diligence that protects both sides of a transaction." },
      { slug: "pitch-deck-support", name: "Pitch Deck Support", detail: "Investor-ready narrative and design that makes the numbers land." },
      { slug: "financial-modelling", name: "Financial Modelling", detail: "Models built for real decisions — fundraising, planning and board reporting." },
      { slug: "business-consultancy", name: "Business Consultancy", detail: "Strategic advisory on structure, operations and growth planning." },
      { slug: "income-tax-consultancy", name: "Income Tax Consultancy", detail: "Specialist advisory for complex or high-stakes tax positions." },
      { slug: "transaction-advisory", name: "Transaction Advisory", detail: "Deal structuring and execution support from term sheet to close." },
      { slug: "mergers-acquisitions", name: "Mergers & Acquisitions", detail: "Buy-side and sell-side M&A advisory, from target search to integration." },
      { slug: "reverse-flip", name: "Reverse Flip", detail: "Structuring support for startups redomiciling their holding company to India." },
      { slug: "sme-ipo", name: "SME IPO", detail: "IPO readiness and execution support for SME exchange listings." },
      { slug: "business-structuring", name: "Business Structuring", detail: "Group structuring and process optimisation built for scale, not just for now." },
    ],
  },
};

export function getCategory(slug) {
  return CATEGORIES[slug];
}

export function getAllServices() {
  return CATEGORY_ORDER.flatMap((catSlug) =>
    CATEGORIES[catSlug].services.map((s) => ({ ...s, category: catSlug }))
  );
}

export function findService(categorySlug, serviceSlug) {
  const category = CATEGORIES[categorySlug];
  if (!category) return null;
  const service = category.services.find((s) => s.slug === serviceSlug);
  if (!service) return null;
  return { ...service, category };
}

const WHO_FOR = {
  start: "Founders and first-time business owners setting up a new entity, or restructuring an existing one.",
  manage: "Businesses that already have an entity in place and need ongoing financial, legal or operational support.",
  scale: "Growth-stage companies, funded startups and investors preparing for a fundraise, transaction or expansion.",
};

const PROCESS = {
  start: [
    "Understand your business and pick the right structure",
    "Prepare and file the required documentation",
    "Liaise with the relevant authority on your behalf",
    "Hand over your certificate, registration or licence",
  ],
  manage: [
    "Review your current records and compliance status",
    "Set up or take over the relevant process",
    "Run it on a recurring cycle with clear deadlines",
    "Report back with what was filed and what's next",
  ],
  scale: [
    "Assess your business, numbers and objective",
    "Build the strategy, model or materials required",
    "Run the process — outreach, diligence or negotiation",
    "Support you through to close and beyond",
  ],
};

const BENEFITS = {
  start: ["Done right the first time", "One point of contact throughout", "No missed government deadlines"],
  manage: ["Predictable, recurring compliance", "Audit-ready records at all times", "Fewer surprises at year-end"],
  scale: ["Investor-grade documentation", "Experienced deal support", "Aligned incentives with your goals"],
};

export function buildServiceContent(service) {
  const catSlug = service.category.slug;
  return {
    whoFor: WHO_FOR[catSlug],
    process: PROCESS[catSlug],
    benefits: BENEFITS[catSlug],
    faqs: [
      {
        q: `How long does ${service.name.toLowerCase()} usually take?`,
        a: "Timelines depend on your specific situation and any back-and-forth with the relevant authority or counterparty. We'll give you a realistic estimate after understanding your business.",
      },
      {
        q: "What do you need from me to get started?",
        a: "Typically some basic business and identity documentation. We'll send you a simple checklist once we understand what you need.",
      },
      {
        q: "Will I have a single point of contact?",
        a: "Yes — you'll work with one VentureBridge team throughout, even when a service touches multiple specialists.",
      },
    ],
  };
}
