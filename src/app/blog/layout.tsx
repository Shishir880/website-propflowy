import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate AI & Operations Insights | PropFlowy Blog",
  description:
    "Practical guides for real estate agents, brokerages, and property developers on speed-to-lead, WhatsApp qualification, admin cost reduction, and pipeline automation.",
  keywords: [
    "Real Estate Lead Automation Blog",
    "Speed to Lead Real Estate",
    "WhatsApp Buyer Qualification",
    "PropFlowy Insights",
  ],
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
