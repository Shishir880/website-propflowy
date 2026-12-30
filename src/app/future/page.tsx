import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Future PropTech | AI, ML, Deep Learning, Computer Vision & Drones | PropFlowy",
  description:
    "Explore PropFlowy's future PropTech video showcase across AI Automation, Machine Learning, Deep Learning, Computer Vision, and Autonomous Drone Systems.",
};

const FUTURE_MEDIA_BANDS = [
  {
    id: "ai",
    code: "01 · AI AUTOMATION",
    title: "AUTONOMOUS REAL ESTATE WORKFLOWS",
    summary:
      "What we deploy today: 24/7 WhatsApp & portal inquiry response, instant buyer qualification, viewing calendar booking, CRM synchronization, and dormant lead reactivation.",
    video: "/videos/ai-automation.mp4",
    image: null as string | null,
    alt: "Modern architecture AI automation video",
  },
  {
    id: "ml-dl",
    code: "02 · MACHINE LEARNING & DEEP LEARNING",
    title: "PREDICTIVE VALUATION & BUYER SCORING",
    summary:
      "Future PropTech layer: ML conversion models and deep neural networks analyzing buyer velocity, district absorption, contracts, and pricing elasticity in real time.",
    video: "/videos/ml-dl-neural.mp4",
    image: null as string | null,
    alt: "Neural network sphere for Machine Learning and Deep Learning",
  },
  {
    id: "cv",
    code: "03 · COMPUTER VISION",
    title: "VISUAL ASSET & CONDITION AUDITS",
    summary:
      "Pixel-level inspection of interior finishes, structural condition, and floor-plan geometry—converting property imagery directly into underwriting intelligence.",
    video: null as string | null,
    image: "/images/vision-camera.jpg",
    alt: "Minimalist modern architectural property at dusk",
  },
  {
    id: "drones-flight",
    code: "04 · AUTONOMOUS DRONES",
    title: "AUTOMATED INSPECTION MISSIONS",
    summary:
      "Autonomous drone units capturing recurring exterior sweeps, roof diagnostics, and real-time construction progress across residential and commercial developments.",
    video: "/videos/drone-flight.mp4",
    image: null as string | null,
    alt: "Autonomous drone flying outdoors",
  },
  {
    id: "drones-aerial",
    code: "05 · AERIAL 3D TELEMETRY",
    title: "CITY-SCALE SITE MAPPING",
    summary:
      "Aerial photogrammetry and 3D topographic verification turning multi-acre developments into live, measurable spatial telemetry.",
    video: "/videos/drone-city-aerial.mp4",
    image: null as string | null,
    alt: "Aerial drone flyover of urban buildings",
  },
];

export default function FuturePropTechPage() {
  return (
    <div className="w-full bg-black text-white">
      {/* ═══ HERO: CLEAN SPACEX VIDEO SHOWCASE (ZERO LINES) ═══ */}
      <section className="relative min-h-[92svh] md:min-h-screen w-full flex items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/25"
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 pt-28 pb-20 md:pb-32">
          <div className="max-w-3xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
              PROPFLOWY HORIZON · FUTURE PROPTECH
            </p>

            <h1 className="font-heading text-5xl sm:text-7xl lg:text-[5.25rem] font-bold uppercase tracking-[-0.02em] leading-[0.9] text-white">
              AUTONOMOUS PROPTECH
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 max-w-xl leading-relaxed">
              Starting with AI automation services today—expanding into Machine Learning, Deep Learning, Computer Vision, and Autonomous Drone Systems.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-5">
              <Link href="/book" className="spacex-btn">
                <span>BOOK BUSINESS AUDIT</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#ai"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-zinc-300 hover:text-white transition-colors"
              >
                <span>WATCH SYSTEM SHOWCASE</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ VIDEO & VISUAL SHOWCASE BANDS (ZERO LINES, ZERO CARDS) ═══ */}
      {FUTURE_MEDIA_BANDS.map((band) => (
        <section
          key={band.id}
          id={band.id}
          className="relative min-h-[82svh] md:min-h-[86vh] w-full flex items-center overflow-hidden bg-black scroll-mt-16"
        >
          {band.video ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 brightness-75"
            >
              <source src={band.video} type="video/mp4" />
            </video>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={band.image || "/images/vision-camera.jpg"}
              alt={band.alt}
              className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-125 brightness-75"
            />
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/25 to-transparent"
          />

          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 py-24 md:pb-32">
            <div className="max-w-2xl space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-300">
                {band.code}
              </p>

              <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-[-0.02em] leading-[0.95] text-white">
                {band.title}
              </h2>

              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl">
                {band.summary}
              </p>

              <div className="pt-3">
                <Link href="/book" className="spacex-btn">
                  <span>BOOK BUSINESS AUDIT</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
