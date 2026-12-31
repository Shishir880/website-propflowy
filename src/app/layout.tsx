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
  metadataBase: new URL("https://propflowy.com"),
  title: {
    default: "PropFlowy | Real Estate AI Automation & Future PropTech Systems",
    template: "%s | PropFlowy",
  },
  description:
    "Audit-first AI automation for real estate agents, brokerages, and developers worldwide—60-second inquiry response, buyer screening, viewing sync, and CRM workflows.",
  keywords: [
    "Real Estate AI Automation",
    "Real Estate Business Audit",
    "WhatsApp Real Estate AI Responder",
    "Property Buyer Qualification AI",
    "Real Estate CRM Workflow Automation",
    "PropTech AI Systems",
    "Computer Vision and Drone PropTech",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://propflowy.com",
    siteName: "PropFlowy",
    title: "PropFlowy | Real Estate AI Automation & Business Transformation",
    description:
      "Revenue growth, cost optimization, and operational excellence for real estate leaders worldwide.",
    images: [
      {
        url: "/images/ai-ml-skyline.jpg",
        width: 1200,
        height: 675,
        alt: "PropFlowy Global Real Estate AI Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PropFlowy | Real Estate AI Automation Systems",
    description:
      "Audit-first real estate AI systems: 60s lead response, qualification, viewing booking, and CRM sync.",
    images: ["/images/ai-ml-skyline.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schemaData = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: "PropFlowy",
      url: "https://propflowy.com",
      email: "info@propflowy.com",
      image: "https://propflowy.com/images/ai-ml-skyline.jpg",
      founder: {
        "@type": "Person",
        name: "Shishir Rahman",
      },
      areaServed: "Worldwide",
      priceRange: "$149 - Custom",
      description:
        "Audit-first real estate AI automation systems: 60-second WhatsApp & portal inquiry response, automated buyer qualification, viewing calendar booking, and CRM integration.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "PropFlowy",
      url: "https://propflowy.com",
    },
  ];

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
              PROPFLOWY &copy; {Math.max(2027, new Date().getFullYear())} &bull;
              AI &middot; ML &middot; DL &middot; CV &middot; DRONE PROPTECH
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
