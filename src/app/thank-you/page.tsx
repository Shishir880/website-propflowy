import { ArrowLeft, CalendarCheck2, CheckCircle2, Mail } from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="bg-black text-white">
      {/* Full-bleed Dark Atmospheric Stage */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black px-6 pt-32 pb-24">
        <img
          src="/images/ai-ml-skyline.jpg"
          alt="PropFlowy global real estate skyline"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/75"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-3xl mx-auto">
          <div className="border-t-2 border-white border-x border-b border-white/15 bg-black/85 backdrop-blur-sm p-8 sm:p-14">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-300 mb-6">
              <CheckCircle2 className="h-4 w-4 text-white shrink-0" />
              <span>Mission Logged · PropFlowy Audit Queue</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[0.95] mb-5">
              Business Audit Request Received.
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-10 max-w-2xl">
              Thank you for sharing your real estate business profile. We will
              review your current workflow and reach out by email to confirm
              your 15-minute diagnostic audit slot.
            </p>

            <div className="border-t border-b border-white/15 py-6 space-y-4 mb-10">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white">
                <CalendarCheck2 className="h-4 w-4 text-white" />
                <span>What your 15-minute audit covers</span>
              </div>
              <ul className="space-y-2.5 text-sm text-neutral-300 list-disc pl-5">
                <li>
                  Where buyer or investor inquiries currently stall across
                  WhatsApp, property portals, website chat, and email.
                </li>
                <li>
                  Specific AI automation steps to cut manual admin overhead and
                  accelerate qualified viewing bookings first.
                </li>
                <li>
                  A fixed-scope milestone plan tailored to your brokerage,
                  agency, or development portfolio.
                </li>
              </ul>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-2 font-mono">
                  <Mail className="h-3.5 w-3.5 text-white" />
                  Direct Desk:{" "}
                  <a
                    href="mailto:info@propflowy.com"
                    className="text-white font-semibold underline underline-offset-4 hover:text-neutral-300"
                  >
                    info@propflowy.com
                  </a>
                </span>
              </div>
            </div>

            <Link href="/" className="spacex-btn">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
