import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Audit Request Confirmed",
  description:
    "Your PropFlowy Real Estate AI Business Audit request has been received.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div className="relative min-h-screen bg-black text-white px-6 pt-32 pb-24 flex items-center justify-center overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/ai-ml-skyline.jpg"
        alt="PropFlowy global real estate skyline"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black"
      />

      <div className="relative z-10 max-w-2xl w-full border-t-2 border-white border-x border-b border-white/15 bg-black/85 backdrop-blur-sm p-8 md:p-12">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400 mb-6">
          <span className="inline-flex h-6 w-6 items-center justify-center border border-white/30 bg-white/10 text-white">
            <Check className="w-3.5 h-3.5" />
          </span>
          AUDIT REQUEST CONFIRMED
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] leading-[0.98] text-white mb-5">
          YOUR WORKFLOW AUDIT IS IN QUEUE.
        </h1>

        <p className="text-zinc-300 text-base leading-relaxed mb-8">
          Thank you for requesting a PropFlowy Real Estate AI &amp; Intelligent Systems Audit. Our operations lead will review your profile and reach out via WhatsApp or email with diagnostic time slots within 4 business hours.
        </p>

        <div className="border-t border-white/15 pt-6 mb-8 space-y-2 font-mono text-xs text-zinc-400">
          <div>01 · Speed-to-lead latency &amp; missed pipeline analysis</div>
          <div>02 · Overhead automation mapping &amp; stack recommendations</div>
          <div>
            Direct desk:{" "}
            <a
              href="mailto:info@propflowy.com"
              className="text-white underline underline-offset-4 hover:text-zinc-300"
            >
              info@propflowy.com
            </a>
          </div>
        </div>

        <Link
          href="/"
          className="spacex-btn inline-flex items-center gap-3 px-7 py-3.5 text-xs uppercase tracking-[0.2em]"
        >
          <ArrowLeft className="w-4 h-4" /> RETURN TO OVERVIEW
        </Link>
      </div>
    </div>
  );
}
