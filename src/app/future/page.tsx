import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Future PropTech | AI, ML, Deep Learning, Computer Vision & Drones",
  description:
    "Explore PropFlowy's future PropTech R&D roadmap—connecting operational AI automation today with Machine Learning yield modeling, Deep Learning valuation, Computer Vision audits, and Autonomous Drones.",
  keywords: [
    "Future PropTech",
    "Real Estate Machine Learning",
    "Real Estate Deep Learning",
    "Property Computer Vision",
    "Autonomous Drone Real Estate Inspection",
    "PropFlowy Horizon",
  ],
  alternates: {
    canonical: "/future",
  },
  openGraph: {
    title: "Future PropTech | AI, ML, DL, Computer Vision & Drones | PropFlowy",
    description:
      "How operational AI automation evolves into autonomous Machine Learning, Deep Learning, Computer Vision, and Drone telemetry for global real estate.",
    url: "https://propflowy.com/future",
    images: [
      {
        url: "/images/drone-inspection.jpg",
        width: 1200,
        height: 675,
        alt: "PropFlowy Future PropTech Architecture",
      },
    ],
  },
};

const FUTURE_MEDIA_BANDS = [
  {
    id: "ai",
    code: "01 · AI AUTOMATION",
    title: "AUTONOMOUS REAL ESTATE WORKFLOWS",
    summary:
      "Our live foundation today: 24/7 WhatsApp and portal response, structured buyer screening, calendar-synced tour booking, CRM memory, and dormant inquiry reactivation.",
    video: "/videos/ai-automation.mp4",
    image: null as string | null,
    alt: "Modern architecture AI automation video",
  },
  {
    id: "ml-dl",
    code: "02 · MACHINE LEARNING & DEEP LEARNING",
    title: "PREDICTIVE VALUATION & BUYER SCORING",
    summary:
      "Machine learning conversion scoring and deep neural models engineered to forecast buyer intent, district absorption velocity, contract intelligence, and pricing elasticity.",
    video: "/videos/ml-dl-neural.mp4",
    image: null as string | null,
    alt: "Neural network sphere for Machine Learning and Deep Learning",
  },
  {
    id: "cv",
    code: "03 · COMPUTER VISION & LiDAR",
    title: "VISUAL ASSET & CONDITION AUDITS",
    summary:
      "Computer vision and LiDAR wireframe pipelines scanning building geometry, facade condition, and interior finishes—converting spatial captures into objective underwriting data.",
    video: "/bg-3d.mp4",
    image: null as string | null,
    alt: "Monochrome skyscraper scanned by glowing computer vision LiDAR wireframe mesh",
  },
  {
    id: "drones-flight",
    code: "04 · AUTONOMOUS DRONES",
    title: "AUTOMATED INSPECTION MISSIONS",
    summary:
      "Autonomous aerial inspection units executing repeatable exterior sweeps, roof condition scans, and milestone tracking across active property developments.",
    video: "/videos/drone-flight.mp4",
    image: null as string | null,
    alt: "Autonomous drone flying outdoors",
  },
  {
    id: "drones-aerial",
    code: "05 · AERIAL 3D TELEMETRY",
    title: "CITY-SCALE SITE MAPPING",
    summary:
      "High-precision aerial photogrammetry and 3D site telemetry enabling developers and institutional portfolios to verify progress remotely across markets.",
    video: "/videos/drone-city-aerial.mp4",
    image: null as string | null,
    alt: "Aerial drone flyover of urban buildings",
  },
];

export default function FuturePropTechPage() {
  const futureSchema = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://propflowy.com" },
        { "@type": "ListItem", position: 2, name: "Future PropTech", item: "https://propflowy.com/future" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "PropFlowy Future PropTech Stack",
      itemListElement: FUTURE_MEDIA_BANDS.map((band, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: band.title,
        description: band.summary,
        url: `https://propflowy.com/future#${band.id}`,
      })),
    },
  ];

  return (
    <div className="w-full bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(futureSchema) }}
      />
      {/* ═══ HERO: DEDICATED AUTO-PLAYING 3D WIREFRAME VIDEO RIGHT AT TOP ═══ */}
      <section className="relative min-h-[92svh] md:min-h-screen w-full flex items-center overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          aria-label="Continuous 3D architectural wireframe flythrough"
          className="absolute inset-0 h-full w-full object-cover scale-105 grayscale contrast-105 brightness-110"
        >
          <source src="/videos/estate-flythrough.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20"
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
              Starting with deterministic AI automation today—evolving into Machine Learning, Deep Learning, Computer Vision, and Autonomous Drone Systems for real estate.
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
              aria-label={band.alt}
              className="absolute inset-0 h-full w-full object-cover scale-105 grayscale contrast-105 brightness-100"
            >
              <source src={band.video} type="video/mp4" />
            </video>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={band.image || "/images/vision-camera.jpg"}
              alt={band.alt}
              className="absolute inset-0 h-full w-full object-cover object-center grayscale contrast-105 brightness-100"
            />
          )}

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
