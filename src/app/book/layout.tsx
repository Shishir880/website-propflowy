import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Real Estate Business Audit | PropFlowy",
  description:
    "Schedule a 15-minute diagnostic audit for your brokerage, agency, or development pipeline. Identify where AI workflows cut admin payroll and accelerate buyer conversion.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Book a Real Estate Business Audit | PropFlowy",
    description:
      "Discover where deterministic AI workflows reduce admin overhead and increase viewing velocity.",
    url: "https://propflowy.com/book",
    images: [
      {
        url: "/images/global-workspace.jpg",
        width: 1200,
        height: 675,
        alt: "PropFlowy Real Estate Systems Audit",
      },
    ],
  },
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
