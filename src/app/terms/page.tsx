import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Commercial scope, deployment ownership, and operational disclaimers for PropFlowy Real Estate AI Automation Systems.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  const year = Math.max(2027, new Date().getFullYear());

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="border-b border-white/15 pt-36 pb-14 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-500 mb-3">
            SERVICE AGREEMENT · PROPFLOWY
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[0.02em] leading-[0.95] text-white">
            TERMS OF SERVICE
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mt-4">
            EFFECTIVE DATE: 2027 · GLOBAL REAL ESTATE AI SYSTEMS
          </p>
        </div>
      </section>

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-4xl mx-auto divide-y divide-white/15 text-sm text-zinc-300 leading-relaxed">
          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              01 · SCOPE OF SERVICES
            </h2>
            <p>
              PropFlowy provides AI business audits, intelligent workflow automation, CRM engineering, and custom real estate software systems for real estate agents, brokerages, property developers, and management teams worldwide. Specific deliverables, milestones, and fixed-scope pricing are governed by your signed statement of work.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              02 · AUDIT ESTIMATES &amp; PROJECTIONS
            </h2>
            <p>
              Operational projections provided during business audits and consultations are based on your workflow metrics and industry benchmarks and do not constitute formal financial or legal guarantees.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              03 · INTELLECTUAL PROPERTY
            </h2>
            <p>
              Upon final payment of any custom deployment tier, workflow configurations and bespoke integrations built inside your dedicated accounts transfer cleanly to your organization. Core PropFlowy methodology and site materials remain protected intellectual property.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              04 · QUESTIONS &amp; NOTICES
            </h2>
            <p>
              Direct legal or commercial inquiries to{" "}
              <a
                href="mailto:info@propflowy.com"
                className="text-white underline underline-offset-4 hover:text-zinc-300"
              >
                info@propflowy.com
              </a>
              .
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-600 mt-8">
              © {year} PropFlowy · Global Real Estate AI Systems. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
