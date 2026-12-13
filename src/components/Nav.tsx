"use client";

import Link from "next/link";
import { useState } from "react";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/off-screen", label: "Off-screen" },
];

// `pathname` is passed in (from NavActive) so this component never reads URL
// data itself — that lets it render during prerender / as a Suspense fallback.
export default function Nav({ pathname = null }: { pathname?: string | null }) {
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || !!pathname?.startsWith(href + "/");

  return (
    <header className="relative z-20 px-5 pt-6 md:px-10">
      <nav className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-[22px] font-bold tracking-[.02em] md:text-[28px]"
        >
          GLORY
        </Link>

        {/* Centre pill (laptop) */}
        <div className="hidden items-center gap-0.5 rounded-full border border-ink/[.08] bg-white p-1.5 shadow-[0_10px_30px_rgba(46,31,71,.07)] md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-[18px] py-2.5 text-sm transition-colors ${
                isActive(l.href)
                  ? "bg-lilac-pale font-bold"
                  : "font-medium hover:bg-lilac-pale/50"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Pink CTA (laptop) */}
        <Link
          href="/contact"
          className="hidden justify-self-end rounded-full bg-pink px-5 py-3 text-sm font-bold text-ink md:inline-flex"
        >
          Start a project →
        </Link>

        {/* Menu button (phone) */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 justify-self-end rounded-full border border-ink/10 bg-white px-4 py-[9px] text-[13px] font-bold shadow-[0_8px_24px_rgba(46,31,71,.07)] md:hidden"
          aria-label="Open menu"
          aria-expanded={open}
        >
          Menu <span className="text-base leading-none">≡</span>
        </button>
      </nav>

      {/* Full-screen menu (phone) */}
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-paper px-5 pt-6 md:hidden">
          <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="font-serif text-[22px] font-bold tracking-[.02em]"
            >
              GLORY
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-[9px] text-[13px] font-bold shadow-[0_8px_24px_rgba(46,31,71,.07)]"
              aria-label="Close menu"
            >
              Close <span className="text-base leading-none">×</span>
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center gap-2 pb-24">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`font-serif text-5xl font-bold ${
                  isActive(l.href) ? "text-plum" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex w-fit rounded-full bg-pink px-6 py-3.5 font-bold text-ink"
            >
              Start a project →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
