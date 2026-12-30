import Link from "next/link";
import { ArrowLeft, Scale } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      {/* SpaceX Editorial Hero Header */}
      <section className="border-b border-white/15 pt-36 pb-14 px-6 sm:px-10">
        <div className="max-w-4xl mx-auto space-y-5">
          <Link
            href="/"
            className="inline-flex items-center font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-2" /> Back to Home
          </Link>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
            <Scale className="h-4 w-4 text-white" />
            <span>PropFlowy · Engagement Terms</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95]">
            Terms of Service
          </h1>
        </div>
      </section>

      {/* Open Hairline Prose */}
      <section className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-20 divide-y divide-white/15">
        <div className="pb-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            01 · Engineering Scope
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Scope &amp; Deliverables
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            PropFlowy engineers custom AI lead qualification, viewing
            scheduling, and CRM integration workflows for real estate businesses
            under clear fixed scopes and milestones agreed upon in writing prior
            to work starting. We do not operate as a licensed real estate broker
            or financial advisor.
          </p>
        </div>

        <div className="py-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            02 · Transparency
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            AI Disclosure &amp; Fallback Handling
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            All deployed agents incorporate honest AI identity disclosure and
            deterministic fallback routing for out-of-scope questions. Final
            verification of commercial terms, pricing, and contractual
            commitments remains with your team.
          </p>
        </div>

        <div className="py-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            03 · Deployment Assurance
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Handoff &amp; 30-Day Bug-Fix Support
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            Each completed workflow deployment includes technical documentation
            and a 30-day bug-fix support window covering defects within the
            agreed specification.
          </p>
        </div>

        <div className="py-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            04 · Ethical Boundaries
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Prohibited Industries Policy
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            PropFlowy does not build, support, or deploy automation systems for
            interest-based lending, gambling, adult content, or deceptive
            marketing schemes.
          </p>
        </div>

        <div className="pt-8 font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
          &copy; {new Date().getFullYear()} PropFlowy &middot; Global Real Estate
          AI Systems. All rights reserved.
        </div>
      </section>
    </div>
  );
}
