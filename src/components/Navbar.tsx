"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "AI Services", href: "/#services" },
  { label: "Future Tech", href: "/future" },
  { label: "Insights", href: "/blog" },
  { label: "Audit", href: "/book" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-xl border-b border-white/15"
          : "bg-gradient-to-b from-black/80 via-black/35 to-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-14 lg:px-16 h-20 flex items-center justify-between gap-6">
        {/* Left: Concept 02 PF Apex Monogram + Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group shrink-0"
          onClick={() => setIsOpen(false)}
        >
          <svg
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
            className="h-7 w-7 shrink-0"
          >
            <path
              fill="#FFFFFF"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M22 20 H54 L63 29 L59 54 L47 64 H31 L24 100 H10 L24 20 Z M36 31 L32 53 H44 L48 49 L50 35 L47 31 H36 Z"
            />
            <path
              fill="#FFFFFF"
              d="M72 20 H112 L104 32 H82 L79 47 H99 L92 59 H77 L70 100 H56 L70 20 H72 Z"
            />
          </svg>
          <span className="font-heading font-bold text-xl sm:text-2xl tracking-[0.24em] uppercase text-white">
            PROPFLOWY
          </span>
        </Link>

        {/* Center: Uppercase Tracked Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-9 text-[11px] font-bold uppercase tracking-[0.18em]"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/#")
                  ? false
                  : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors whitespace-nowrap ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: SpaceX Sharp Rectangular CTA */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            href="/book"
            className="text-[11px] font-bold uppercase tracking-[0.16em] text-white border border-white/75 hover:bg-white hover:text-black px-5 py-2.5 transition-all duration-200 whitespace-nowrap"
          >
            Book Audit
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="lg:hidden p-2 -mr-2 text-white hover:opacity-75 transition-opacity"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden border-t border-white/15 bg-black/95 backdrop-blur-2xl px-6 py-8 space-y-5">
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-white/10"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-white/85 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="spacex-btn w-full text-center"
            >
              Book Business Audit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
