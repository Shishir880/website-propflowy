export interface PropFlowyOfferTier {
  id: string;
  badge: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  featured?: boolean;
}

export const PROPFLOWY_OFFERS: PropFlowyOfferTier[] = [
  {
    id: "audit-starter",
    badge: "STEP 01 · TRIPWIRE START",
    name: "48-Hour Lead Audit + First Live AI Flow",
    price: "$149",
    cadence: "one-time",
    summary:
      "Fast, low-risk starting point for solo agents or small teams. We audit your inquiry leaks and deploy your first 60-second WhatsApp or web auto-responder.",
    features: [
      "Complete Lead Response & Pipeline Leak Report",
      "1 Live 24/7 Inquiry Responder (WhatsApp or Web Chat)",
      "Buyer Budget, Location & Timeline Pre-Screening",
      "Direct Calendar Link Handoff & Walkthrough Video",
    ],
    ctaLabel: "Start $149 Audit & Setup",
    ctaHref: "/book?tier=starter",
  },
  {
    id: "core-system",
    badge: "STEP 02 · MOST POPULAR",
    name: "Full Lead-to-Viewing Automation System",
    price: "$750",
    cadence: "setup + $249/mo",
    summary:
      "End-to-end automated pipeline for growing brokerages and active teams. Respond in under 60 seconds, qualify leads, sync CRM records, and book showings automatically.",
    features: [
      "Omnichannel AI Qualification (WhatsApp, Web & Portal Leads)",
      "Automated Viewing Scheduling & Calendar Protection",
      "3-Step Follow-Up & Cold Lead Reactivation Sequences",
      "Clean CRM Logging (GoHighLevel, HubSpot, Pipedrive or Sheets)",
      "30-Day Bug-Fix Support + Human Escalation Rules",
    ],
    ctaLabel: "Book System Audit",
    ctaHref: "/book?tier=core",
    featured: true,
  },
  {
    id: "developer-custom",
    badge: "STEP 03 · BROKERAGES & DEVELOPERS",
    name: "Multi-Project & Portfolio AI Architecture",
    price: "Custom",
    cadence: "fixed milestone scope",
    summary:
      "Built for property developers and multi-agent brokerages handling high launch volume across regions, languages, and showroom desks.",
    features: [
      "Multi-Project Knowledge Base & Unit Availability Routing",
      "Round-Robin Agent Assignment & Manager Visibility",
      "Strict Data Isolation & Private API Credentials",
      "Multilingual Support for International Investor Inquiries",
      "Dedicated Deployment Roadmap & Team Training",
    ],
    ctaLabel: "Request Custom Scope",
    ctaHref: "/book?tier=custom",
  },
];

// Recurring SaaS Affiliate Slots (Set your GoHighLevel / Make / Brevo links here when ready)
export interface RecommendedStackSlot {
  id: string;
  name: string;
  role: string;
  whyPropFlowyUsesIt: string;
  ctaText: string;
  href: string; // Empty string hides link cleanly until you add your affiliate URL
}

export const RECOMMENDED_STACK_SLOTS: RecommendedStackSlot[] = [
  {
    id: "crm-ghl",
    name: "All-in-One Real Estate CRM & WhatsApp Pipeline",
    role: "CRM & SMS/WhatsApp Hub",
    whyPropFlowyUsesIt:
      "Centralizes portal leads, automated follow-up sequences, and agent calendars in one place.",
    ctaText: "Start 14-Day Trial",
    href: "",
  },
  {
    id: "workflow-make",
    name: "Visual Workflow & Lead Routing Engine",
    role: "No-Code Connectors",
    whyPropFlowyUsesIt:
      "Connects property forms, spreadsheets, and instant notifications with zero manual copy-pasting.",
    ctaText: "Try Free Plan",
    href: "",
  },
];
