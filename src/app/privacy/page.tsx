import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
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
            <ShieldCheck className="h-4 w-4 text-white" />
            <span>PropFlowy · Data Governance</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95]">
            Privacy Policy
          </h1>
        </div>
      </section>

      {/* Open Hairline Prose */}
      <section className="max-w-4xl mx-auto px-6 sm:px-10 py-14 sm:py-20 divide-y divide-white/15">
        <div className="pb-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            01 · Infrastructure
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Data Architecture &amp; Isolated Keys
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            PropFlowy builds lead intake workflows with isolated API keys and
            encrypted transport (TLS). Lead details captured through your
            WhatsApp, web chat, or email workflows are routed directly to your
            authorized CRM and calendar endpoints.
          </p>
        </div>

        <div className="py-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            02 · Model Governance
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            AI Model &amp; Knowledge Isolation
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            Your approved business knowledge base and prospect conversations are
            isolated to your environment and are never shared across clients or
            used to train public foundation models.
          </p>
        </div>

        <div className="py-10 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            03 · Lifecycle Control
          </div>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white">
            Retention &amp; Deletion
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            Transient staging logs are retained only as needed for debugging and
            reliability monitoring during your support window. You may request
            export or deletion of your workflow data at any time via{" "}
            <a
              href="mailto:info@propflowy.com"
              className="text-white font-semibold underline underline-offset-4 hover:text-neutral-300"
            >
              info@propflowy.com
            </a>
            .
          </p>
        </div>

        <div className="pt-8 font-mono text-xs uppercase tracking-[0.16em] text-neutral-500">
          Last Updated: December 2026 &middot; Contact: info@propflowy.com
        </div>
      </section>
    </div>
  );
}
