"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  CalendarCheck2,
  Check,
  CheckCircle2,
  ClipboardList,
  Pause,
  Play,
  SearchCheck,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

type SegmentKey = "agent" | "brokerage" | "developer";

interface BlueprintStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
}

const STAGES: BlueprintStage[] = [
  {
    id: "audit",
    step: "01",
    title: "Business Audit",
    subtitle: "Bottlenecks & cost leaks",
  },
  {
    id: "recommend",
    step: "02",
    title: "Recommended Systems",
    subtitle: "Where AI delivers ROI",
  },
  {
    id: "impact",
    step: "03",
    title: "Cost & Speed Impact",
    subtitle: "Faster, leaner operations",
  },
  {
    id: "experience",
    step: "04",
    title: "Live Buyer Flow",
    subtitle: "Inquiry to booked viewing",
  },
];

const SEGMENT_DATA: Record<
  SegmentKey,
  {
    label: string;
    profileTitle: string;
    auditFindings: { area: string; issue: string; impact: string }[];
    recommendations: { module: string; purpose: string; outcome: string }[];
    impactSummary: {
      revenue: string;
      cost: string;
      operations: string;
    };
    buyerMsg: string;
    aiReply: string;
    bookedOutcome: string;
  }
> = {
  agent: {
    label: "Real Estate Agent",
    profileTitle: "Solo Agent / Top Producer Audit",
    auditFindings: [
      {
        area: "Showing Hours Delay",
        issue:
          "WhatsApp & portal leads wait 3–6 hours while you are on tours.",
        impact: "Lost Deals",
      },
      {
        area: "Unscreened Viewings",
        issue:
          "Driving to showings for buyers without financing or timeline.",
        impact: "Wasted Time",
      },
      {
        area: "Manual Follow-Ups",
        issue: "Forgetting 2nd and 3rd check-ins on warm past inquiries.",
        impact: "Missed Commission",
      },
    ],
    recommendations: [
      {
        module: "24/7 Property Inquiry Assistant",
        purpose:
          "Replies instantly to WhatsApp & web leads using your approved listing details.",
        outcome: "Sub-60s First Reply",
      },
      {
        module: "Buyer Readiness Screening",
        purpose:
          "Checks budget, financing status, and move-in window before offering slots.",
        outcome: "Qualified Showings Only",
      },
      {
        module: "Automated Viewing & CRM Log",
        purpose:
          "Books confirmed tours on your calendar and updates your contact list.",
        outcome: "Zero Admin Busywork",
      },
    ],
    impactSummary: {
      revenue: "Capture warm buyer & seller inquiries while in active showings",
      cost: "Eliminate need for a part-time scheduling coordinator",
      operations:
        "Every showing confirmed with buyer budget & preferences upfront",
    },
    buyerMsg:
      "Hi, saw your 3-bed listing in Oakridge. Is the garden unit still open for Saturday viewing?",
    aiReply:
      "Hello! I'm the automated scheduling assistant for Sarah's team. Yes, the Oakridge 3-bed is open. To confirm the best slot for Saturday, are you pre-approved or buying with cash, and what is your target move-in timeframe?",
    bookedOutcome:
      "Saturday 11:00 AM Showing Booked · Buyer Brief Sent to Agent",
  },
  brokerage: {
    label: "Brokerage",
    profileTitle: "Multi-Agent Real Estate Brokerage Audit",
    auditFindings: [
      {
        area: "Portal Lead Leakage",
        issue:
          "Inquiries split across portals, WhatsApp, and forms with slow routing.",
        impact: "Slow Speed-to-Lead",
      },
      {
        area: "Advisor Calendar Drain",
        issue:
          "Agents spend 35%+ of their week qualifying cold leads manually.",
        impact: "High Operating Cost",
      },
      {
        area: "Inconsistent CRM Data",
        issue:
          "Managers lack clear visibility into lead stage and follow-up status.",
        impact: "Zero Forecasting",
      },
    ],
    recommendations: [
      {
        module: "Unified Multi-Channel Intake",
        purpose:
          "Centralizes WhatsApp, website chat, and email inquiries in under 60 seconds.",
        outcome: "100% Lead Capture",
      },
      {
        module: "Smart Territory & Budget Routing",
        purpose:
          "Qualifies buyer budget and property type, then routes to the right advisor.",
        outcome: "Higher Call Conversion",
      },
      {
        module: "Automated CRM Pipeline Sync",
        purpose:
          "Logs structured lead summaries and viewing statuses into HubSpot / Pipedrive.",
        outcome: "Real-Time Visibility",
      },
    ],
    impactSummary: {
      revenue: "Higher inquiry-to-viewing conversion across every agent seat",
      cost: "Cut repetitive intake & CRM admin overhead across your brokerage",
      operations: "Standardized qualification and clean pipeline reporting",
    },
    buyerMsg:
      "We're relocating our regional office and need 4,500 sq ft commercial space near downtown.",
    aiReply:
      "Welcome—I'm the automated intake assistant for Crestline Brokerage. We represent several downtown commercial suites around 4,500 sq ft. Could you share your target monthly lease budget and desired move-in quarter so I can connect you with our commercial lead?",
    bookedOutcome:
      "Routed to Commercial Desk · Thu 2:00 PM Consultation Locked",
  },
  developer: {
    label: "Property Developer",
    profileTitle: "Property Developer & Off-Plan Project Audit",
    auditFindings: [
      {
        area: "High-Volume Ad Inquiries",
        issue:
          "Campaign spikes overwhelm sales teams with repetitive floorplan & payment FAQs.",
        impact: "Delayed Responses",
      },
      {
        area: "Cross-Timezone Investors",
        issue:
          "International buyers message overnight and get no answer until morning.",
        impact: "Lost Reservations",
      },
      {
        area: "Spreadsheet Bottlenecks",
        issue:
          "Manual follow-up lists cause hot off-plan leads to slip between launches.",
        impact: "Lower Absorption",
      },
    ],
    recommendations: [
      {
        module: "24/7 Off-Plan Concierge",
        purpose:
          "Answers unit specs, payment milestones, and handover timelines from approved docs.",
        outcome: "24/7 Global Coverage",
      },
      {
        module: "Investor Qualification & Booking",
        purpose:
          "Screens investment budget & unit preference before booking showroom/VR tours.",
        outcome: "Serious Buyers First",
      },
      {
        module: "Developer CRM & Sales Sync",
        purpose:
          "Pushes investor profiles and unit interest straight into your sales pipeline.",
        outcome: "Faster Unit Absorption",
      },
    ],
    impactSummary: {
      revenue:
        "Engage local & international investors 24/7 during launch campaigns",
      cost: "Handle campaign lead spikes without scaling call-center headcount",
      operations:
        "Every showroom visit pre-qualified by unit type and payment plan",
    },
    buyerMsg:
      "Interested in a 2-bed waterfront unit in Phase 2. What is the post-handover payment schedule?",
    aiReply:
      "Hello! I'm the automated project assistant for Marina Residences. Phase 2 2-bedroom units start with a 10% reservation and a 60/40 post-handover plan per our official brochure. Would you like to book a private showroom or virtual walkthrough this week?",
    bookedOutcome:
      "Showroom Walkthrough Booked · Phase 2 Investor Synced to CRM",
  },
};

export default function WorkflowDemoFrame({
  initialPlaying = false,
}: {
  initialPlaying?: boolean;
}) {
  const [activeStage, setActiveStage] = useState(0);
  const [segment, setSegment] = useState<SegmentKey>("agent");
  const [isPlaying, setIsPlaying] = useState(initialPlaying);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => {
        if (prev >= STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2800);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const data = SEGMENT_DATA[segment];

  return (
    <div id="workflow-demo" className="w-full scroll-mt-24">
      <div className="border border-white/15 bg-black overflow-hidden md:min-h-[540px] flex flex-col">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/15 bg-white/[0.02]">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 bg-white/40" />
              <span className="h-2 w-2 bg-white/25" />
              <span className="h-2 w-2 bg-white/15" />
            </div>
            <div className="h-3.5 w-px bg-white/15" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] font-bold text-white">
              Live AI Pipeline Simulator
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Segment Switcher */}
            <div className="inline-flex border border-white/20 bg-black">
              {(Object.keys(SEGMENT_DATA) as SegmentKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSegment(key)}
                  className={`cursor-pointer px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] font-bold transition-colors border-r last:border-r-0 border-white/15 ${
                    segment === key
                      ? "bg-white text-black"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {SEGMENT_DATA[key].label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (!isPlaying && activeStage === STAGES.length - 1) {
                  setActiveStage(0);
                }
                setIsPlaying((prev) => !prev);
              }}
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-white/35 bg-transparent hover:bg-white hover:text-black font-mono text-[10px] uppercase tracking-[0.16em] font-bold text-white transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" /> Auto-Run
                </>
              )}
            </button>
          </div>
        </div>

        {/* Split Showcase */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0">
          {/* Left Navigation Rail */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/15 bg-black/35 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between px-2 mb-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Transformation Flow
                </span>
                <span className="text-[11px] text-neutral-400">4 steps</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                {STAGES.map((stage, idx) => {
                  const isActive = activeStage === idx;
                  const isDone = activeStage > idx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setActiveStage(idx);
                      }}
                      className={`group text-left px-3.5 py-3 border transition-all cursor-pointer ${
                        isActive
                          ? "bg-white/10 border-white"
                          : "bg-transparent border-transparent hover:border-white/20 hover:bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-5 w-5 flex items-center justify-center font-mono text-[10px] font-bold border shrink-0 ${
                            isActive
                              ? "bg-white border-white text-black"
                              : isDone
                                ? "bg-white/20 border-white/40 text-white"
                                : "bg-black border-white/20 text-neutral-400"
                          }`}
                        >
                          {isDone ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            stage.step
                          )}
                        </span>
                        <span
                          className={`text-xs font-semibold ${
                            isActive
                              ? "text-white"
                              : "text-neutral-300 group-hover:text-white"
                          }`}
                        >
                          {stage.title}
                        </span>
                      </div>
                      <div className="hidden md:block pl-7.5 mt-0.5 text-[11px] text-neutral-400">
                        {stage.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="hidden md:flex items-center gap-2 px-3 py-2.5 border border-white/15 bg-black font-mono text-[10px] uppercase tracking-wider text-neutral-300">
              <ShieldCheck className="h-3.5 w-3.5 text-white shrink-0" />
              <span>Audit-first · Fixed scope</span>
            </div>
          </div>

          {/* Right Outcome Pane */}
          <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between bg-black/25 overflow-y-auto">
            {activeStage === 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <SearchCheck className="h-3.5 w-3.5 text-white" />
                    {data.profileTitle}
                  </span>
                    <span className="text-[11px] text-neutral-400">
                      Diagnostic Findings
                    </span>
                  </div>

                  <div className="border border-white/15 bg-white/[0.03] divide-y divide-white/10">
                    {data.auditFindings.map((item) => (
                    <div
                      key={item.area}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="text-xs font-semibold text-white">
                          {item.area}
                        </div>
                        <div className="text-xs text-neutral-300">
                          {item.issue}
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] font-medium text-white bg-white/10 border border-white/20 rounded px-2 py-0.5 w-fit">
                        {item.impact}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStage === 1 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <ClipboardList className="h-3.5 w-3.5 text-white" />
                    Where Automation Should Be Applied
                  </span>
                    <span className="text-[11px] text-neutral-400">
                      Tailored Recommendations
                    </span>
                  </div>

                  <div className="border border-white/15 bg-white/[0.03] divide-y divide-white/10">
                    {data.recommendations.map((rec) => (
                    <div
                      key={rec.module}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="max-w-md">
                        <div className="text-xs font-semibold text-white">
                          {rec.module}
                        </div>
                        <div className="text-xs text-neutral-300">
                          {rec.purpose}
                        </div>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                        <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                        {rec.outcome}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeStage === 2 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <TrendingUp className="h-3.5 w-3.5 text-white" />
                    Projected Operational Transformation
                  </span>
                  <span className="text-[11px] text-neutral-400">
                    {data.label}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <div className="border-l-2 border-white border border-white/15 bg-white/[0.06] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-white mb-1">
                      Revenue Growth
                    </div>
                    <p className="text-xs sm:text-[13px] text-neutral-100">
                      {data.impactSummary.revenue}
                    </p>
                  </div>
                  <div className="border border-white/15 bg-white/[0.02] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-neutral-300 mb-1">
                      Cost Optimization
                    </div>
                    <p className="text-xs sm:text-[13px] text-neutral-200">
                      {data.impactSummary.cost}
                    </p>
                  </div>
                  <div className="border border-white/15 bg-white/[0.02] p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-neutral-300 mb-1">
                      Operational Excellence
                    </div>
                    <p className="text-xs sm:text-[13px] text-neutral-200">
                      {data.impactSummary.operations}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeStage === 3 && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/15">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <Building2 className="h-3.5 w-3.5 text-white" />
                    {data.label} · Live Prospect Experience
                  </span>
                  <span className="text-[11px] text-white font-semibold">
                    Under 60s Response
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="border border-white/15 bg-white/[0.04] p-3.5 max-w-xl">
                    <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-neutral-400 mb-1">
                      Prospect Inquiry
                    </div>
                    <p className="text-xs text-neutral-100 leading-relaxed">
                      {data.buyerMsg}
                    </p>
                  </div>

                  <div className="border border-white/35 bg-white/[0.09] p-3.5 max-w-xl ml-auto">
                    <div className="font-mono text-[10px] uppercase tracking-wider font-semibold text-white mb-1">
                      Brand-Approved AI Assistant
                    </div>
                    <p className="text-xs text-white leading-relaxed">
                      {data.aiReply}
                    </p>
                  </div>
                </div>

                <div className="border-t-2 border-white border border-white/20 bg-white/[0.06] px-4 py-3 flex items-center gap-2 text-xs text-white font-mono uppercase tracking-wider">
                  <CalendarCheck2 className="h-3.5 w-3.5 text-white shrink-0" />
                  {data.bookedOutcome}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
              <span>
                Step {STAGES[activeStage].step} of 04 ·{" "}
                <span className="text-white font-medium">
                  {STAGES[activeStage].title}
                </span>
              </span>
              <span>{data.label} Blueprint</span>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-neutral-300 font-medium tracking-wide">
        Real Estate Business Audit → Cost Optimization &amp; Automation Blueprint
      </p>
    </div>
  );
}
