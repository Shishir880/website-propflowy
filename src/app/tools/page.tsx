"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Check, Copy } from "lucide-react";
import { RECOMMENDED_STACK_SLOTS } from "@/lib/funnelConfig";

type ToolTab = "commission" | "payroll" | "scripts" | "audit";

const SCRIPT_SCENARIOS = [
  { id: "new-lead", label: "60-Sec First Reply" },
  { id: "no-reply", label: "48h No-Reply Follow-Up" },
  { id: "viewing", label: "Viewing Confirmation" },
  { id: "reactivate", label: "Cold Lead Reactivation" },
] as const;

const AUDIT_QUESTIONS = [
  {
    id: "speed",
    question: "How quickly does your team reply to a new WhatsApp or portal lead?",
    options: [
      { label: "Under 2 minutes (automated or dedicated desk)", score: 20 },
      { label: "Within 15–60 minutes during work hours", score: 12 },
      { label: "A few hours later or next morning", score: 4 },
    ],
  },
  {
    id: "qualify",
    question: "How do you check buyer budget, location, and timeline before a call?",
    options: [
      { label: "Automated pre-screening asks key questions upfront", score: 20 },
      { label: "Agent manually texts or calls back-and-forth", score: 10 },
      { label: "We take every call blind and qualify live", score: 3 },
    ],
  },
  {
    id: "followup",
    question: "What happens when a warm buyer stops replying after asking for price?",
    options: [
      { label: "Automated 3–7 day polite check-in sequence runs", score: 20 },
      { label: "Agents remember to follow up sometimes", score: 8 },
      { label: "The lead gets buried in chat history", score: 2 },
    ],
  },
  {
    id: "crm",
    question: "Where do WhatsApp, web form, and portal inquiries get saved?",
    options: [
      { label: "Synced automatically into one CRM pipeline", score: 20 },
      { label: "Copied manually into spreadsheets/CRM at end of day", score: 9 },
      { label: "Scattered across personal phones and email threads", score: 2 },
    ],
  },
  {
    id: "calendar",
    question: "How are property viewings or showroom visits booked?",
    options: [
      { label: "Qualified buyers pick an open calendar slot automatically", score: 20 },
      { label: "Back-and-forth texting to find a matching time", score: 10 },
      { label: "Manual phone coordination between coordinator & agent", score: 4 },
    ],
  },
] as const;

export default function FreeToolsPage() {
  const [activeTab, setActiveTab] = useState<ToolTab>("commission");

  const [monthlyLeads, setMonthlyLeads] = useState(120);
  const [avgCommission, setAvgCommission] = useState(6500);
  const [replyMinutes, setReplyMinutes] = useState(45);
  const [closeRatePct, setCloseRatePct] = useState(3.5);

  const commissionStats = useMemo(() => {
    const lossFactor =
      replyMinutes <= 2 ? 0.04 : replyMinutes <= 10 ? 0.16 : replyMinutes <= 30 ? 0.28 : replyMinutes <= 90 ? 0.42 : 0.55;
    const baselineDeals = (monthlyLeads * closeRatePct) / 100;
    const lostDealsPerMonth = Number((baselineDeals * lossFactor).toFixed(1));
    const lostRevenueMonth = Math.round(lostDealsPerMonth * avgCommission);
    const lostRevenueYear = lostRevenueMonth * 12;
    return { lostDealsPerMonth, lostRevenueMonth, lostRevenueYear };
  }, [monthlyLeads, avgCommission, replyMinutes, closeRatePct]);

  const [teamCount, setTeamCount] = useState(4);
  const [manualHoursPerWeek, setManualHoursPerWeek] = useState(9);
  const [hourlyRate, setHourlyRate] = useState(22);

  const payrollStats = useMemo(() => {
    const hoursMonth = Math.round(teamCount * manualHoursPerWeek * 4.33);
    const costMonth = Math.round(hoursMonth * hourlyRate);
    const costYear = costMonth * 12;
    const hoursSavedYear = Math.round(hoursMonth * 12 * 0.72);
    return { hoursMonth, costMonth, costYear, hoursSavedYear };
  }, [teamCount, manualHoursPerWeek, hourlyRate]);

  const [scenario, setScenario] = useState<(typeof SCRIPT_SCENARIOS)[number]["id"]>("new-lead");
  const [agentName, setAgentName] = useState("Shishir");
  const [brandName, setBrandName] = useState("PropFlowy Realty");
  const [areaName, setAreaName] = useState("Downtown Waterfront");
  const [copiedScript, setCopiedScript] = useState(false);

  const generatedScript = useMemo(() => {
    if (scenario === "new-lead") {
      return `Hi! This is ${agentName} from ${brandName} — thanks for reaching out about ${areaName}.\n\nTo share the best matching options (and pricing/floor plans) right away:\n1. Are you looking to buy for yourself or as an investment?\n2. What rough budget range & bedroom count work best for you?\n3. Would you prefer a quick 10-min call or a private viewing this week?`;
    }
    if (scenario === "no-reply") {
      return `Hi again — ${agentName} from ${brandName} checking in briefly.\n\nEarlier you asked about ${areaName}. Two similar units just opened with flexible payment terms.\n\nWant me to send over the updated price sheet and availability link here on WhatsApp?`;
    }
    if (scenario === "viewing") {
      return `Confirmed! Looking forward to meeting you for the ${areaName} viewing.\n\nLocation Pin: [Insert Maps Link]\nTime: [Day, Time]\n\nReply "RESCHEDULE" anytime if your schedule shifts. — ${agentName}, ${brandName}`;
    }
    return `Hi! Quick note from ${agentName} at ${brandName} — a few months back you inquired around ${areaName}.\n\nWe just updated our developer launch list with new inventory before public release. Still actively looking this quarter, or should I pause updates for now?`;
  }, [scenario, agentName, brandName, areaName]);

  const copyScript = () => {
    navigator.clipboard.writeText(generatedScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 1800);
  };

  const [auditAnswers, setAuditAnswers] = useState<Record<string, number>>({
    speed: 4,
    qualify: 10,
    followup: 8,
    crm: 9,
    calendar: 10,
  });

  const auditScore = useMemo(
    () => Object.values(auditAnswers).reduce((sum, val) => sum + val, 0),
    [auditAnswers]
  );

  const auditStatus =
    auditScore >= 80
      ? { label: "High Automation Maturity", summary: "Pipeline captures leads fast—focus on dead-lead reactivation and multi-project routing." }
      : auditScore >= 50
      ? { label: "Moderate Leaks Detected", summary: "Your team is losing warm inquiries between reply delays and manual CRM coordination." }
      : { label: "High Revenue Leakage", summary: "Slow first replies and scattered follow-ups cost deals every week. Start with a 60-second AI responder." };

  const activeAffiliates = RECOMMENDED_STACK_SLOTS.filter((s) => s.href.trim().length > 0);

  return (
    <div className="w-full bg-black text-white">
      {/* ═══ COMPACT FULL-BLEED TELEMETRY VIDEO HERO ═══ */}
      <section className="relative min-h-[52vh] w-full flex items-end overflow-hidden bg-black">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        >
          <source src="/bg-3d.mp4" type="video/mp4" />
        </video>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/40"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-16 pt-36">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-white/75">
              Free Diagnostics &middot; Zero Signup
            </p>
            <h1 className="font-heading text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
              Real Estate Lead-Leak Calculators
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              Quantify missed commissions, estimate admin payroll waste, and copy proven WhatsApp qualification scripts in seconds.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ SPACEX SUB-NAV BAR ═══ */}
      <div className="border-y border-white/15 bg-black">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {[
            { id: "commission", label: "01 · Lost Commission" },
            { id: "payroll", label: "02 · Admin Cost Waste" },
            { id: "scripts", label: "03 · WhatsApp Scripts" },
            { id: "audit", label: "04 · Readiness Score" },
          ].map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as ToolTab)}
                className={`cursor-pointer py-5 px-4 text-xs font-mono uppercase tracking-[0.14em] font-bold transition-colors text-center ${
                  active ? "bg-white text-black" : "bg-black text-neutral-400 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══ ACTIVE DIAGNOSTIC STAGE ═══ */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24 space-y-16">
        {activeTab === "commission" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                01 &middot; Speed-to-Lead Calculator
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                Deals Lost to Slow Inquiry Replies
              </h2>

              <div className="space-y-5 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Monthly Inbound Inquiries</span>
                    <span className="text-white font-bold">{monthlyLeads}</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={1000}
                    step={10}
                    value={monthlyLeads}
                    onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Average Commission ($)</span>
                    <span className="text-white font-bold">${avgCommission.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min={1000}
                    max={50000}
                    step={500}
                    value={avgCommission}
                    onChange={(e) => setAvgCommission(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Current Avg Reply Delay</span>
                    <span className="text-white font-bold">{replyMinutes} min</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={180}
                    step={1}
                    value={replyMinutes}
                    onChange={(e) => setReplyMinutes(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Baseline Close Rate</span>
                    <span className="text-white font-bold">{closeRatePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    step={0.5}
                    value={closeRatePct}
                    onChange={(e) => setCloseRatePct(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                Estimated Monthly Leakage
              </div>
              <div className="font-heading text-6xl sm:text-7xl font-bold text-white tracking-tight">
                ${commissionStats.lostRevenueMonth.toLocaleString()}
              </div>
              <div className="space-y-1 text-sm text-neutral-400 border-t border-white/15 pt-4">
                <div>~{commissionStats.lostDealsPerMonth} deals cooling off per month</div>
                <div>${commissionStats.lostRevenueYear.toLocaleString()} annual commission impact</div>
              </div>
              <div className="pt-2">
                <Link href="/book?tier=starter" className="spacex-btn">
                  <span>Fix With $149 48h AI Audit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                02 &middot; Admin Payroll Calculator
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white">
                Cost of Repetitive Manual Tasks
              </h2>

              <div className="space-y-5 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Team Members Handling Leads</span>
                    <span className="text-white font-bold">{teamCount}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    step={1}
                    value={teamCount}
                    onChange={(e) => setTeamCount(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Manual Hrs / Week Per Person</span>
                    <span className="text-white font-bold">{manualHoursPerWeek} hrs</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={manualHoursPerWeek}
                    onChange={(e) => setManualHoursPerWeek(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono uppercase tracking-wider mb-2">
                    <span className="text-neutral-400">Hourly Time Cost ($)</span>
                    <span className="text-white font-bold">${hourlyRate}/hr</span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={100}
                    step={2}
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(Number(e.target.value))}
                    className="w-full accent-white cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                Monthly Payroll Overhead
              </div>
              <div className="font-heading text-6xl sm:text-7xl font-bold text-white tracking-tight">
                ${payrollStats.costMonth.toLocaleString()}
              </div>
              <div className="space-y-1 text-sm text-neutral-400 border-t border-white/15 pt-4">
                <div>{payrollStats.hoursMonth} hours/month on repeat FAQs &amp; CRM entry</div>
                <div>Reclaimable: ~{payrollStats.hoursSavedYear.toLocaleString()} hrs/yr (${payrollStats.costYear.toLocaleString()}/yr)</div>
              </div>
              <div className="pt-2">
                <Link href="/book?tier=core" className="spacex-btn">
                  <span>Audit Team Workflow</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeTab === "scripts" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                03 &middot; WhatsApp Templates
              </div>
              <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-white">
                Buyer Qualification Scripts
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {SCRIPT_SCENARIOS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScenario(s.id)}
                    className={`p-3 text-xs font-mono uppercase tracking-wider text-left border cursor-pointer transition ${
                      scenario === s.id
                        ? "bg-white text-black border-white font-bold"
                        : "bg-black text-neutral-400 border-white/20 hover:text-white"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="Agent Name"
                  className="w-full px-4 py-3 bg-black border-b border-white/25 text-sm text-white focus:outline-none focus:border-white"
                />
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Brokerage / Brand"
                  className="w-full px-4 py-3 bg-black border-b border-white/25 text-sm text-white focus:outline-none focus:border-white"
                />
                <input
                  type="text"
                  value={areaName}
                  onChange={(e) => setAreaName(e.target.value)}
                  placeholder="Project / Area"
                  className="w-full px-4 py-3 bg-black border-b border-white/25 text-sm text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-white/15 lg:pl-12 space-y-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                  Ready-to-Send Template
                </span>
                <button
                  type="button"
                  onClick={copyScript}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-white/70 text-white text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-white hover:text-black transition-colors"
                >
                  {copiedScript ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copiedScript ? "Copied" : "Copy Script"}</span>
                </button>
              </div>

              <pre className="py-6 border-y border-white/15 text-sm text-neutral-200 whitespace-pre-wrap font-sans leading-relaxed">
                {generatedScript}
              </pre>

              <Link href="/book?tier=starter" className="spacex-btn">
                <span>Automate Replies 24/7</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}

        {activeTab === "audit" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                04 &middot; Self-Assessment
              </div>
              <h2 className="font-heading text-3xl font-bold uppercase tracking-tight text-white">
                Automation Readiness Scorecard
              </h2>
              <div className="divide-y divide-white/15 border-t border-white/15">
                {AUDIT_QUESTIONS.map((q, idx) => (
                  <div key={q.id} className="py-6 space-y-3">
                    <div className="text-sm font-semibold text-white">
                      {idx + 1}. {q.question}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt) => {
                        const picked = auditAnswers[q.id] === opt.score;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              setAuditAnswers((prev) => ({ ...prev, [q.id]: opt.score }))
                            }
                            className={`text-left px-4 py-2.5 text-xs border cursor-pointer transition ${
                              picked
                                ? "bg-white text-black border-white font-bold"
                                : "bg-black text-neutral-400 border-white/15 hover:text-white"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-12 lg:sticky lg:top-28 space-y-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                Your Score
              </div>
              <div className="font-heading text-7xl font-bold text-white">
                {auditScore}
                <span className="text-xl font-mono text-neutral-500"> / 100</span>
              </div>
              <div className="space-y-2 border-t border-white/15 pt-4">
                <div className="font-mono text-xs uppercase tracking-wider text-white">
                  {auditStatus.label}
                </div>
                <p className="text-sm text-neutral-400 leading-relaxed">{auditStatus.summary}</p>
              </div>
              <div className="pt-2">
                <Link href="/book" className="spacex-btn">
                  <span>Book 15-Min Audit</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {activeAffiliates.length > 0 && (
          <div className="border-t border-white/15 pt-12 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
              Recommended DIY Infrastructure
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {activeAffiliates.map((item) => (
                <div key={item.id} className="space-y-2 border-t border-white/10 pt-4">
                  <div className="text-xs font-mono text-neutral-500">{item.role}</div>
                  <div className="text-base font-bold text-white">{item.name}</div>
                  <p className="text-xs text-neutral-400">{item.whyPropFlowyUsesIt}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-block text-xs font-bold uppercase tracking-wider text-white hover:underline pt-1"
                  >
                    {item.ctaText} &rarr;
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
