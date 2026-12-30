import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ScrollWorldCanvas from "@/components/ScrollWorldCanvas";
import { AnalyticsGuard } from "@/components/AnalyticsGuard";
import AIChatbot from "@/components/AIChatbot";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "PropFlowy | AI Automation Today & Future Autonomous PropTech",
  description:
    "PropFlowy by Shishir Rahman: audit-first AI automation systems for real estate today, converging AI, Machine Learning, Deep Learning, Computer Vision, and Drone intelligence into next-gen PropTech.",
  keywords: [
    "PropTech Infrastructure",
    "Real Estate AI Automation",
    "Real Estate Computer Vision and Drones",
    "Property Lead Qualification AI",
    "PropFlowy",
    "Real Estate Business Audit",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://propflowy.com",
    siteName: "PropFlowy",
    title:
      "PropFlowy | Real Estate Business Transformation Through AI & Intelligent Systems",
    description:
      "Revenue Growth, Cost Optimization & Operational Excellence for real estate leaders worldwide.",
  },
  twitter: {
    card: "summary_large_image",
    title: "PropFlowy | Real Estate AI Automation Systems",
    description:
      "Real Estate Business Transformation Through AI & Intelligent Systems — Worldwide.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PropFlowy",
    url: "https://propflowy.com",
    email: "info@propflowy.com",
    founder: {
      "@type": "Person",
      name: "Shishir Rahman",
    },
    areaServed: "Worldwide",
    description:
      "Real Estate Business Transformation Through AI & Intelligent Systems: 24/7 WhatsApp and portal inquiry automation, buyer pre-screening, viewing scheduling, and CRM integration.",
  };

  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>

      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans antialiased bg-transparent text-white min-h-screen flex flex-col relative`}
      >
        <ScrollWorldCanvas />
        <Navbar />
        <AnalyticsGuard />
        <AIChatbot />

        <main className="flex-1 w-full relative z-10">{children}</main>

        {/* Minimalist SpaceX-Style Footer */}
        <footer className="relative z-10 bg-black/90 backdrop-blur-md border-t border-white/15">
          <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            <div>
              PROPFLOWY &copy; {new Date().getFullYear()} &bull; AI &middot; ML
              &middot; DL &middot; CV &middot; DRONE PROPTECH
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 text-white/80">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <Link
                href="/#services"
                className="hover:text-white transition-colors"
              >
                AI Services
              </Link>
              <Link
                href="/future"
                className="hover:text-white transition-colors"
              >
                Future Tech
              </Link>
              <Link href="/blog" className="hover:text-white transition-colors">
                Insights
              </Link>
              <Link href="/book" className="hover:text-white transition-colors">
                Audit
              </Link>
              <Link
                href="/privacy"
                className="hover:text-white transition-colors"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms
              </Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
