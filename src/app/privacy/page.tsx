import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How PropFlowy handles client inquiry data, real estate CRM API security, and data deletion requests globally.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  const year = Math.max(2027, new Date().getFullYear());

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="border-b border-white/15 pt-36 pb-14 px-6 md:px-10">
        <div className="max-w-4xl mx-auto">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-500 mb-3">
            LEGAL &amp; DATA GOVERNANCE · PROPFLOWY
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-[0.02em] leading-[0.95] text-white">
            PRIVACY POLICY
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 mt-4">
            EFFECTIVE DATE: 2027 · GLOBAL OPERATIONS
          </p>
        </div>
      </section>

      <section className="py-16 px-6 md:px-10">
        <div className="max-w-4xl mx-auto divide-y divide-white/15 text-sm text-zinc-300 leading-relaxed">
          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              01 · INFORMATION WE COLLECT
            </h2>
            <p>
              When you submit a Real Estate Business Audit request, submit website inquiries, or message our AI assistant, we collect the contact and operational details you voluntarily provide—including your name, email, phone/WhatsApp number, business role, and monthly inquiry volume.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              02 · HOW WE USE YOUR DATA
            </h2>
            <p>
              Information collected is used strictly to prepare your workflow audit, model operational ROI, configure requested automation deployments, and communicate directly with you. We never sell, rent, or broker client contact lists or CRM lead data to third parties.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              03 · CLIENT CRM &amp; AI SECURITY
            </h2>
            <p>
              Audit engagements and deployed AI workflows connect directly to your own CRM, messaging accounts, and cloud infrastructure under scoped API permissions. Your proprietary client database remains under your legal ownership at all times.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.02em] text-white mb-3">
              04 · CONTACT &amp; DELETION REQUESTS
            </h2>
            <p>
              To request export, modification, or permanent deletion of your submitted contact records, email{" "}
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
