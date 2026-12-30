import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="w-full bg-black text-white">
      {/* ═══ CHAPTER 1: FULL-BLEED VIDEO HERO ═══ */}
      <section className="relative min-h-[92vh] w-full flex items-end overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        >
          <source src="/bg-3d.mp4" type="video/mp4" />
        </video>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20 pt-32">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/80">
              PropFlowy &middot; Global Real Estate AI Systems
            </p>

            <h1 className="font-heading text-4xl sm:text-6xl lg:text-[4.4rem] font-bold uppercase tracking-tight leading-[0.94] text-white">
              Real Estate Business Transformation Through AI &amp; Intelligent Systems
            </h1>

            <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.16em] text-white/80 pt-1">
              Revenue Growth &middot; Cost Optimization &middot; Operational Excellence
            </p>

            <div className="pt-4">
              <Link href="/book" className="spacex-btn">
                <span>Book Audit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CHAPTER 2: FULL-BLEED IMAGE — INSTANT INQUIRY AI ═══ */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ai-ml-skyline.jpg"
          alt="Modern waterfront luxury skyline at night"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-black/20"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
          <div className="max-w-xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
              60-Second Response &middot; WhatsApp &amp; Portals
            </p>

            <h2 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
              Autonomous Buyer Qualification
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Replies in under 60 seconds, screens buyer budget and timeline, and
              books confirmed property viewings straight onto your calendar.
            </p>

            <div className="pt-3">
              <Link href="/book" className="spacex-btn">
                <span>Book Audit</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CHAPTER 3: FULL-BLEED ARCHITECTURAL IMAGE — OPERATIONS ═══ */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92fb1ab?q=80&w=1800&auto=format&fit=crop"
          alt="Modern glass high-rise architecture"
          className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.55]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/25"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
          <div className="max-w-xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
              CRM Sync &amp; Cost Optimization
            </p>

            <h2 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
              Eliminate Manual Intake &amp; Admin Waste
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Replaces manual spreadsheets and repetitive brochure replies across
              HubSpot, GoHighLevel, Salesforce, Follow Up Boss, and Pipedrive—24/7.
            </p>

            <div className="pt-3">
              <Link href="/tools" className="spacex-btn">
                <span>Free ROI Tools</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CHAPTER 4: FULL-BLEED IMAGE — BROKERAGES & DEVELOPERS ═══ */}
      <section className="relative min-h-[82vh] w-full flex items-end overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1800&auto=format&fit=crop"
          alt="Minimalist luxury real estate workspace"
          className="absolute inset-0 w-full h-full object-cover object-center grayscale contrast-125 brightness-[0.5]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/30"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 md:pb-20">
          <div className="max-w-xl space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/75">
              Fixed-Scope Deployment &middot; From $149
            </p>

            <h2 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
              Built For Agents, Brokerages &amp; Developers
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Begin with a 48-hour pipeline audit and first live AI responder.
              Scale only when revenue impact and time savings are proven.
            </p>

            <div className="pt-3">
              <Link href="/blog" className="spacex-btn">
                <span>Read Insights</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CHAPTER 5: SPACEX VERTICAL DROP-LINE CLOSE ═══ */}
      <section className="bg-black py-24 px-6 text-center border-t border-white/15">
        <div className="max-w-2xl mx-auto space-y-7">
          <div aria-hidden="true" className="h-16 w-px bg-white/30 mx-auto" />

          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-400">
            Shishir Rahman &middot; PropFlowy &middot; Global
          </p>

          <h2 className="font-heading text-3xl sm:text-5xl font-bold uppercase tracking-tight text-white leading-[1.02]">
            Start With a 15-Minute Business Audit
          </h2>

          <div className="pt-2">
            <Link href="/book" className="spacex-btn">
              <span>Book Audit</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
