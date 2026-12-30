import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Real Estate AI Calculators, Follow-Up Scripts & Audit Tools | PropFlowy",
  description:
    "Calculate how much commission slow lead replies cost your real estate team, audit manual admin payroll waste, and generate WhatsApp follow-up scripts free.",
  keywords: [
    "Real Estate Lead Response Calculator",
    "Lost Commission Calculator",
    "Real Estate WhatsApp Follow Up Scripts",
    "Brokerage Automation Readiness Audit",
  ],
};

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
