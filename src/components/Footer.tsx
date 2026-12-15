"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

const COLS: {
  heading: string;
  links: { label: string; href?: string }[];
}[] = [
  {
    heading: "Pages",
    links: [
      { label: "Work", href: "/work" },
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Off-screen", href: "/off-screen" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Elsewhere",
    links: [
      { label: "GitHub", href: "https://github.com/Glorybk100" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/glorysinkhonde/" },
    ],
  },
  {
    // The Now column is a status, not navigation — no links.
    heading: "Now",
    links: [
      { label: "Reading Project Hail Mary" },
      { label: "Learning Tagalog" },
      { label: "Watching Miss Day and Night" },
    ],
  },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // the big GLORY word rises up from the bottom edge as you arrive
      gsap.from(".footer-giant", {
        yPercent: 55,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 95%" },
      });
    },
    { scope: root }
  );

  return (
    <footer ref={root} className="relative px-5 pt-16 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-2 gap-7 pb-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-8">
          <div className="col-span-2 flex flex-col gap-3.5 md:col-span-1">
            <span className="font-serif text-[34px] italic leading-[1.15]">
              Thanks for stopping by.
            </span>
            <a
              href="mailto:glory@codeselah.com"
              className="w-fit border-b-[1.5px] border-lilac pb-0.5 text-[17px] font-bold"
            >
              glory@codeselah.com
            </a>
          </div>
          {COLS.map((col) => (
            <div key={col.heading}>
              <h4 className="mb-3.5 text-xs font-bold uppercase tracking-[.14em] text-plum">
                {col.heading}
              </h4>
              {col.links.map((l) =>
                l.href ? (
                  l.href.startsWith("http") ? (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mb-2.5 block text-[15px]"
                    >
                      {l.label}
                    </a>
                  ) : (
                    <Link key={l.label} href={l.href} className="mb-2.5 block text-[15px]">
                      {l.label}
                    </Link>
                  )
                ) : (
                  <span key={l.label} className="mb-2.5 block text-[15px]">
                    {l.label}
                  </span>
                )
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink/[.12] py-[18px]">
          <span className="text-[13px] text-muted">© 2026 codeselah</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-[13px] text-muted"
          >
            Back to top ↑
          </button>
        </div>

        <div
          className="footer-giant overflow-hidden text-center font-serif font-bold leading-[.72] tracking-[-.02em] text-transparent"
          style={{
            fontSize: "clamp(120px, 29vw, 380px)",
            height: "clamp(84px, 20vw, 250px)",
            marginBottom: "clamp(-40px, -3vw, -12px)",
            backgroundImage: "linear-gradient(180deg,#D9CCFF,#F3EDFF)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
          aria-hidden="true"
        >
          GLORY
        </div>
      </div>
    </footer>
  );
}
