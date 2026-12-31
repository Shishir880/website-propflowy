"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, ArrowRight, Loader2, ArrowLeft } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

const AUDIT_BENEFITS = [
  {
    code: "01",
    title: "Revenue & Speed-to-Lead Audit",
    desc: "We benchmark your inquiry response latency and identify high-intent buyer deals lost to slow follow-up.",
  },
  {
    code: "02",
    title: "Cost & Overhead Automation Map",
    desc: "Line-by-line review of repetitive admin, scheduling, listing prep, and CRM entry that AI agents can replace.",
  },
  {
    code: "03",
    title: "90-Day ROI Deployment Blueprint",
    desc: "Exact architecture showing time saved, operational cost reduction, and payback before you invest.",
  },
];

export default function BookPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    role: "",
    leads: "",
  });

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setStep(2);

    try {
      await fetch(`${API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          status: "partial",
        }),
      });
      await fetch(`${API_URL}/analytics/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event_type: "lead_step_1" }),
      });
    } catch {
      // Offline / static fallback safety
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await fetch(`${API_URL}/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: "Real Estate Business Audit",
          query: `Monthly Inquiries: ${formData.leads}`,
          volume: formData.role,
          crm: "Audit Requested",
          status: "complete",
        }),
      });

      await fetch(`${API_URL}/analytics/event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event_type: "lead_complete" }),
      });

      router.push("/thank-you");
    } catch {
      router.push("/thank-you");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Compact Video Hero Header */}
      <section className="relative min-h-[46vh] flex items-end pt-32 pb-12 overflow-hidden border-b border-white/15">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover grayscale contrast-105 brightness-110 opacity-75"
        >
          <source src="/bg-3d.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 w-full">
          <div className="font-mono text-[11px] uppercase tracking-[0.26em] text-zinc-400 mb-3">
            BUSINESS TRANSFORMATION AUDIT · GLOBAL REAL ESTATE
          </div>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-[0.02em] leading-[0.95] text-white max-w-4xl">
            AUDIT YOUR REAL ESTATE WORKFLOWS.
          </h1>
          <p className="text-zinc-300 text-base md:text-lg max-w-2xl mt-4 leading-relaxed">
            Built for agents, brokerages, and property developers worldwide. Discover where AI cuts operational cost and captures faster revenue before you build.
          </p>
        </div>
      </section>

      {/* Hairline Main Split */}
      <section className="py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Audit Breakdown */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500 mb-2">
                WHAT HAPPENS IN YOUR 30-MINUTE SESSION
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-[0.02em] text-white">
                ZERO-HYPE OPERATIONAL DIAGNOSTIC
              </h2>
            </div>

            <div className="border-t border-white/15 divide-y divide-white/15">
              {AUDIT_BENEFITS.map((item) => (
                <div key={item.code} className="py-6 flex gap-5">
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500 pt-1">
                    {item.code}
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-[0.02em] text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-white/15 p-5 bg-white/[0.02]">
              <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400 mb-2">
                COMPATIBLE GLOBAL STACKS
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Integrates cleanly with HubSpot, Salesforce, Follow Up Boss, GoHighLevel, Pipedrive, WhatsApp Cloud API, and custom property ERPs.
              </p>
            </div>
          </div>

          {/* Right: 2-Step SpaceX Audit Form */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="border-t-2 border-white border-x border-b border-white/15 bg-black/85 backdrop-blur-sm p-8 md:p-10"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-5 mb-8">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    STEP 0{step} / 02
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl font-bold uppercase tracking-[0.02em] text-white mt-1">
                    {step === 1 ? "CONTACT DETAILS" : "BUSINESS PROFILE"}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-8 transition-colors ${
                      step >= 1 ? "bg-white" : "bg-white/20"
                    }`}
                  />
                  <span
                    className={`h-2 w-8 transition-colors ${
                      step >= 2 ? "bg-white" : "bg-white/20"
                    }`}
                  />
                </div>
              </div>

              {step === 1 ? (
                <form onSubmit={handleNext} className="space-y-6">
                  <div>
                    <label
                      htmlFor="audit-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Alex Mercer"
                      className="w-full bg-black border border-white/25 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                    >
                      WHATSAPP OR PHONE NUMBER *
                    </label>
                    <input
                      id="audit-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+1 (555) 014-2890"
                      className="w-full bg-black border border-white/25 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="audit-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                    >
                      WORK EMAIL
                    </label>
                    <input
                      id="audit-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="alex@brokerage.com"
                      className="w-full bg-black border border-white/25 px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="spacex-btn w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-xs uppercase tracking-[0.2em]"
                  >
                    CONTINUE TO BUSINESS PROFILE <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="audit-role"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                    >
                      BUSINESS TYPE *
                    </label>
                    <select
                      id="audit-role"
                      required
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      className="w-full bg-black border border-white/25 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    >
                      <option value="">Select your business model...</option>
                      <option value="Real Estate Agent">Real Estate Agent</option>
                      <option value="Real Estate Brokerage">Real Estate Brokerage</option>
                      <option value="Property Developer">Property Developer</option>
                      <option value="Property Management">Property Management</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="audit-leads"
                      className="block font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 mb-2"
                    >
                      MONTHLY INQUIRIES / LEADS *
                    </label>
                    <select
                      id="audit-leads"
                      required
                      value={formData.leads}
                      onChange={(e) =>
                        setFormData({ ...formData, leads: e.target.value })
                      }
                      className="w-full bg-black border border-white/25 px-4 py-3.5 text-sm text-white focus:outline-none focus:border-white transition-colors"
                    >
                      <option value="">Select monthly inquiry volume...</option>
                      <option value="0-50">0 – 50 inquiries / month</option>
                      <option value="51-200">51 – 200 inquiries / month</option>
                      <option value="200-1000">200 – 1,000 inquiries / month</option>
                      <option value="1000+">1,000+ inquiries / month</option>
                    </select>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-white/25 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 hover:border-white hover:text-white transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" /> BACK
                    </button>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="spacex-btn flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 text-xs uppercase tracking-[0.2em] disabled:opacity-60"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" /> SCHEDULING...
                        </>
                      ) : (
                        <>
                          <Check className="w-4 h-4" /> REQUEST BUSINESS AUDIT
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
