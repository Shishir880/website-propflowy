import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Real Estate Business Audit | PropFlowy",
  description:
    "Schedule a 15-minute diagnostic audit for your real estate business. We identify where AI automation cuts costs, speeds up lead-to-viewing conversion, and improves operations.",
};

export default function BookLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
