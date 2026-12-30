"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Loader2,
  Lock,
} from "lucide-react";
import { useRouter } from "next/navigation";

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

  const handleNext = async () => {
    if (formData.name && formData.phone) {
      setStep(2);

      const API_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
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

        const sessionId = localStorage.getItem("propflowy_session_id");
        if (sessionId) {
          await fetch(`${API_URL}/analytics/event`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: sessionId,
              event_type: "lead_step_1",
              page_url: window.location.pathname,
            }),
          });
        }
      } catch {
        // Ignore when local backend route is unavailable
      }
    }
  };

  const handleBack = () => setStep(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const API_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        service: "Real Estate Business Audit",
        query: `Monthly Inquiries: ${formData.leads}`,
        volume: formData.role,
        crm: "Audit Requested",
      };

      try {
        await fetch(`${API_URL}/leads`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const sessionId = localStorage.getItem("propflowy_session_id");
        if (sessionId) {
          await fetch(`${API_URL}/analytics/event`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              session_id: sessionId,
              event_type: "lead_complete",
              page_url: window.location.pathname,
            }),
          });
        }
      } catch {
        // Proceed smoothly even if backend route is offline
      }

      router.push("/thank-you");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-black text-white">
      {/* Compact Full-bleed SpaceX Video Hero */}
      <section className="relative min-h-[46vh] w-full flex items-end overflow-hidden bg-black border-b border-white/15">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        >
          <source src="/bg-3d.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/60"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-36 pb-14">
          <div className="max-w-3xl space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-300">
              PropFlowy &middot; Global Real Estate AI Systems
            </div>
            <h1 className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-white leading-[0.94]">
              Book Your 15-Min Business Audit.
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
              Tell us about your real estate pipeline. We pinpoint manual
              bottlenecks, quantify response leakage, and map your fixed-scope
              real estate AI automation rollout.
            </p>
          </div>
        </div>
      </section>

      {/* Open Two-Column Booking Stage */}
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 px-6 sm:px-10 py-16 sm:py-24 items-start">
        {/* Left Context — Open SpaceX Hairline List */}
        <div className="flex-1 lg:sticky lg:top-28 max-w-xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 pb-4 border-b border-white/15">
            What Your Audit Covers
          </div>

          <div className="divide-y divide-white/15 border-b border-white/15">
            <div className="py-6 flex items-start gap-4">
              <CheckCircle2 className="h-5 w-5 text-white shrink-0 mt-0.5" />
              <div>
                <h2 className="font-heading text-lg font-bold uppercase tracking-tight text-white mb-1">
                  Cost &amp; Bottleneck Identification
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Pinpoint where manual follow-ups, admin tasks, and slow
                  replies are costing your brokerage time and commission.
                </p>
              </div>
            </div>

            <div className="py-6 flex items-start gap-4">
              <FileCheck2 className="h-5 w-5 text-white shrink-0 mt-0.5" />
              <div>
                <h2 className="font-heading text-lg font-bold uppercase tracking-tight text-white mb-1">
                  AI Automation First Roadmap
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Clear recommendations on which WhatsApp, portal, and CRM
                  workflows to automate first under fixed milestones and a
                  30-day bug-fix window.
                </p>
              </div>
            </div>

            <div className="py-6 flex items-start gap-4">
              <Lock className="h-5 w-5 text-white shrink-0 mt-0.5" />
              <div>
                <h2 className="font-heading text-lg font-bold uppercase tracking-tight text-white mb-1">
                  Strict Confidentiality &amp; Ethical Standards
                </h2>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  Isolated credentials, honest AI identity disclosure, and
                  strict client data privacy across international real estate portfolios.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full lg:w-[480px] shrink-0">
          <div className="border-t-2 border-white bg-white/[0.02] border-x border-b border-white/15 p-6 sm:p-9">
            <div className="flex gap-2 mb-7 items-center">
              <div className="h-0.5 flex-1 bg-white" />
              <div
                className={`h-0.5 flex-1 transition-colors ${
                  step === 2 ? "bg-white" : "bg-white/20"
                }`}
              />
            </div>

            <form
              onSubmit={
                step === 1
                  ? (e) => {
                      e.preventDefault();
                      handleNext();
                    }
                  : handleSubmit
              }
              className="flex flex-col gap-5"
            >
              {step === 1 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white mb-1">
                      Contact Details
                    </h2>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                      Step 1 of 2 · Who should we prepare the audit notes for?
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                      Full Name
                    </Label>
                    <Input
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="bg-black border-white/25 h-11 px-3.5 rounded-none text-white placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-white"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                      Phone or WhatsApp Number
                    </Label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="bg-black border-white/25 h-11 px-3.5 rounded-none text-white placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-white"
                      placeholder="+1 (555) 014-2890"
                      required
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!formData.name || !formData.phone}
                    className="spacex-btn w-full h-12 mt-2 justify-center"
                  >
                    <span>Continue</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white mb-1">
                      Business Profile
                    </h2>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400">
                      Step 2 of 2 · Helps us tailor your audit recommendations.
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                      Work Email
                    </Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-black border-white/25 h-11 px-3.5 rounded-none text-white placeholder:text-neutral-500 focus-visible:ring-1 focus-visible:ring-white"
                      placeholder="you@brokerage.com"
                      required
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                      Business Type
                    </Label>
                    <select
                      required
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      className="flex h-11 w-full rounded-none border border-white/25 bg-black px-3.5 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                    >
                      <option value="" disabled className="bg-black text-neutral-500">
                        Select business type...
                      </option>
                      <option value="Real Estate Agent" className="bg-black text-white">
                        Solo Real Estate Agent / Advisor
                      </option>
                      <option value="Real Estate Brokerage" className="bg-black text-white">
                        Real Estate Brokerage Team
                      </option>
                      <option value="Property Developer" className="bg-black text-white">
                        Property Developer
                      </option>
                      <option value="Property Management" className="bg-black text-white">
                        Property Management Firm
                      </option>
                    </select>
                  </div>

                  <div className="grid gap-2">
                    <Label className="font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                      Monthly Property Inquiries
                    </Label>
                    <select
                      required
                      value={formData.leads}
                      onChange={(e) =>
                        setFormData({ ...formData, leads: e.target.value })
                      }
                      className="flex h-11 w-full rounded-none border border-white/25 bg-black px-3.5 text-sm text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white"
                    >
                      <option value="" disabled className="bg-black text-neutral-500">
                        Select inquiry volume...
                      </option>
                      <option value="0-50" className="bg-black text-white">
                        0 – 50 Inquiries / month
                      </option>
                      <option value="51-200" className="bg-black text-white">
                        51 – 200 Inquiries / month
                      </option>
                      <option value="200-1000" className="bg-black text-white">
                        200 – 1,000 Inquiries / month
                      </option>
                      <option value="1000+" className="bg-black text-white">
                        1,000+ Inquiries / month
                      </option>
                    </select>
                  </div>

                  <div className="flex gap-3 mt-2">
                    <Button
                      type="button"
                      onClick={handleBack}
                      variant="outline"
                      className="h-12 w-12 shrink-0 rounded-full bg-transparent border-white/40 hover:bg-white/10 p-0"
                      aria-label="Back to step 1"
                    >
                      <ArrowLeft className="h-4 w-4 text-white" />
                    </Button>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="spacex-btn flex-1 h-12 justify-center"
                    >
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        "Request Business Audit"
                      )}
                    </Button>
                  </div>
                </div>
              )}

              <p className="text-center font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-500 pt-2">
                Confidential submission · Zero spam or high-pressure sales.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
