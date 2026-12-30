import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate AI & PropTech Insights | PropFlowy Blog",
  description:
    "Original field playbooks for real estate agents, brokerages, and developers on 60-second lead conversion, CRM automation, cost reduction, and computer-vision PropTech.",
  keywords: [
    "Real Estate AI Automation Blog",
    "Speed to Lead Real Estate",
    "WhatsApp Buyer Qualification",
    "Real Estate CRM Reactivation",
    "PropTech Insights",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Real Estate AI & PropTech Insights | PropFlowy",
    description:
      "Actionable playbooks on 60-second inquiry response, brokerage overhead automation, and autonomous PropTech.",
    url: "https://propflowy.com/blog",
    images: [
      {
        url: "/images/ai-ml-skyline.jpg",
        width: 1200,
        height: 675,
        alt: "PropFlowy Real Estate AI Insights",
      },
    ],
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
