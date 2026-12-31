import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "PropFlowy | Real Estate AI Automation & Operational Business Audits",
  description:
    "We audit real estate brokerages, agencies, and property developers first—then deploy 60-second AI lead responders, buyer screening, viewing booking, and CRM automation.",
  alternates: {
    canonical: "/",
  },
};

const AI_VIDEO_SERVICES = [
  {
    code: "SERVICE 01 · REVENUE CAPTURE",
    title: "60-SECOND WHATSAPP & PORTAL AI",
    description:
      "Every buyer message arriving via WhatsApp, web chat, or property portals gets an immediate, brand-verified reply in under 60 seconds—sharing floor plans, pricing tiers, and availability 24/7 so warm inquiries never leak after hours.",
    video: "/videos/ai-automation.mp4",
    ctaLabel: "BOOK BUSINESS AUDIT",
    ctaHref: "/book",
  },
  {
    code: "SERVICE 02 · QUALIFICATION & CRM",
    title: "BUYER SCREENING, CALENDAR & CRM SYNC",
    description:
      "Qualifies buyer budget, financing readiness, and target timeline in plain language, books confirmed property viewings directly onto advisor calendars, and logs structured deal notes into HubSpot, Salesforce, Follow Up Boss, or GoHighLevel.",
    video: "/videos/ml-dl-neural.mp4",
    ctaLabel: "REQUEST AUDIT",
    ctaHref: "/book",
  },
  {
    code: "SERVICE 03 · MARGIN & SCALE",
    title: "PIPELINE REVIVAL & DEVELOPER CONCIERGE",
    description:
      "Re-engages 30-to-180-day dormant database leads with property-specific check-ins and automates multi-project launch inquiries across global time zones—cutting repetitive admin payroll without adding coordinators.",
    video: "/videos/drone-city-aerial.mp4",
    ctaLabel: "START WITH AUDIT",
    ctaHref: "/book",
  },
];

const AUDIT_FLOW = [
  {
    step: "01",
    title: "BUSINESS AUDIT",
    text: "We measure inquiry response latency, CRM leakage, and repetitive admin workload across your team to uncover recoverable deals and cost savings.",
  },
  {
    step: "02",
    title: "AI SYSTEM BUILD",
    text: "We recommend and engineer only high-ROI automations inside your existing CRM and messaging tools—starting with a $149 48-hour live pilot.",
  },
  {
    step: "03",
    title: "LIVE DEPLOYMENT",
    text: "Production rollout with transparent AI disclosure, human advisor escalation, full ownership of workflows, and 30-day optimization support.",
  },
];

export default function HomePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Real Estate AI Automation & Operational Business Audit",
    provider: {
      "@type": "ProfessionalService",
      name: "PropFlowy",
      url: "https://propflowy.com",
    },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "PropFlowy Real Estate AI Services",
      itemListElement: [
        {
          "@type": "Offer",
          priceCurrency: "USD",
          price: "149",
          itemOffered: {
            "@type": "Service",
            name: "48-Hour Lead Audit + First Live AI Flow",
            description:
              "Operational workflow audit and 60-second WhatsApp & portal AI responder pilot.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Buyer Screening, Calendar & CRM Sync",
            description:
              "Automated buyer qualification, viewing calendar booking, and HubSpot/Salesforce/Follow Up Boss/GoHighLevel synchronization.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pipeline Revival & Developer Concierge",
            description:
              "30-to-180-day dormant lead reactivation and multi-project developer inquiry concierge.",
          },
        },
      ],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does PropFlowy's Real Estate AI Business Audit work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We review your inbound inquiry channels, first-response delay, CRM workflow, and repetitive admin tasks in a 15-minute diagnostic, then map which AI automations cut cost and increase viewing bookings.",
        },
      },
      {
        "@type": "Question",
        name: "Which real estate CRMs does PropFlowy integrate with?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PropFlowy connects cleanly into HubSpot, Salesforce, Follow Up Boss, GoHighLevel, Pipedrive, and WhatsApp Cloud API without forcing a platform migration.",
        },
      },
      {
        "@type": "Question",
        name: "What is the starting scope and timeline?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Engagements begin with a $149 48-hour pipeline audit and first live AI responder pilot before scaling into full CRM and scheduling automation.",
        },
      },
    ],
  };

  return (
    <div className="w-full text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* ═══ HERO: FULL-VIEWPORT 3D SCROLL VIDEO (CLEAR BRIGHTNESS, NO DARK CRUSH) ═══ */}
      <section className="relative min-h-[92svh] md:min-h-screen w-full flex items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent"
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 pt-28 pb-20 md:pb-32">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
              PROPFLOWY · REAL ESTATE AI AUTOMATION
            </p>

            <h1 className="font-heading text-5xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase tracking-[-0.02em] leading-[0.9] text-white">
              AI SYSTEMS FOR REAL ESTATE
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
              We audit your brokerage, agency, or development operations first—then deploy AI workflows that capture warm leads in 60 seconds, qualify buyers, and cut admin overhead.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-5">
              <Link href="/book" className="spacex-btn">
                <span>BOOK BUSINESS AUDIT</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/future"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300 hover:text-white transition-colors"
              >
                <span>FUTURE DRONE &amp; ML LAB</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FULL-BLEED VIDEO SERVICE EXPLAINERS (NO BORDERS, NO LINES) ═══ */}
      <div id="services" className="scroll-mt-16">
        {AI_VIDEO_SERVICES.map((svc) => (
          <section
            key={svc.code}
            className="relative min-h-[82svh] md:min-h-[86vh] w-full flex items-center overflow-hidden bg-black"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              aria-label={svc.title}
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-105 brightness-100"
            >
              <source src={svc.video} type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent"
            />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 py-24 md:pb-32">
              <div className="max-w-2xl space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-300">
                  {svc.code}
                </p>

                <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.02em] leading-[0.95] text-white">
                  {svc.title}
                </h2>

                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl">
                  {svc.description}
                </p>

                <div className="pt-3">
                  <Link href={svc.ctaHref} className="spacex-btn">
                    <span>{svc.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ═══ CLEAN AUDIT-FIRST PROCESS (ZERO LINES, ZERO CARDS) ═══ */}
      <section className="bg-black py-28 md:py-36 px-6 md:px-14 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="max-w-2xl mb-16 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">
              HOW WE WORK · FIXED-SCOPE FROM $149
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[0.96] text-white">
              AUDIT FIRST. AUTOMATE SECOND.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {AUDIT_FLOW.map((item) => (
              <div key={item.step} className="space-y-3">
                <div className="font-mono text-xs uppercase tracking-[0.24em] text-zinc-500">
                  {item.step}
                </div>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.01em] text-white">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-14 flex flex-wrap items-center gap-6">
            <Link href="/book" className="spacex-btn">
              <span>BOOK BUSINESS AUDIT</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300 hover:text-white transition-colors"
            >
              <span>READ FIELD INSIGHTS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
