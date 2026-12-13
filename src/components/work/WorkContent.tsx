"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import Shot from "@/components/ui/Shot";
import Pill from "@/components/ui/Pill";

const FILTERS = ["All", "AI tools", "Web apps", "Calculators", "Websites"];

const PROJECTS = [
  { slug: "ai-program-importer", client: "JustGains · AI tool", year: "2025", title: "AI Program Importer", pills: ["AI vision", "C#", "React"], cat: "AI tools" },
  { slug: "real-estate-simulator", client: "Philippe Tinawi · Web app", year: "2025", title: "Real Estate Simulator", pills: ["Next.js", "Supabase", "TypeScript"], cat: "Web apps" },
  { slug: "saas-pricing-calculator", client: "Oh Blimey · Calculator", year: "2025", title: "SaaS Pricing Calculator", pills: ["React", "Tailwind", "Pricing logic"], cat: "Calculators" },
  { slug: "reddit-insights", client: "OrygoAI · AI SaaS", year: "2024", title: "Reddit Insights", pills: ["Auth", "Reddit API", "Node.js"], cat: "AI tools" },
  { slug: "media-asset-quiz", client: "[Client] · Quiz", year: "2024", title: "Media Asset Quiz", pills: ["React", "Logic"], cat: "Calculators" },
  { slug: "wordpress-sites", client: "TalentTent · Syncurio · Websites", year: "2023", title: "WordPress Sites", pills: ["WordPress", "PHP"], cat: "Websites" },
];

export default function WorkContent() {
  const root = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("All");
  const [ink, setInk] = useState({ left: 0, width: 0 });

  const visible =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === active);

  // slide the tab underline to the active filter
  useLayoutEffect(() => {
    const el = tabsRef.current?.querySelector<HTMLElement>(
      `[data-tab="${active}"]`
    );
    if (el) setInk({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".work-title", { y: 24, autoAlpha: 0, duration: 0.9, ease: "power3.out" });
    },
    { scope: root }
  );

  // cards rise in pairs on filter change / scroll
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".wcard", {
        y: 30,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: { each: 0.1, from: "start" },
        scrollTrigger: { trigger: ".wgrid", start: "top 85%" },
      });
    },
    { scope: root, dependencies: [active] }
  );

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <main ref={root}>
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                Projects · 2023 to now
              </span>
              <h1 className="work-title m-0 font-serif text-[52px] font-bold leading-[.95] text-ink md:text-[110px]">
                All work{" "}
                <span className="align-top font-serif text-[.32em] italic text-plum">
                  ({pad(visible.length)})
                </span>
              </h1>
            </div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              Every project here was designed and built with care, from the first
              sketch to the last pixel.
            </p>
          </div>

          <div
            ref={tabsRef}
            className="relative flex gap-4 overflow-x-auto border-b border-ink/[.12] text-[13px] font-medium md:gap-7 md:text-[15px]"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                data-tab={f}
                onClick={() => setActive(f)}
                className={`whitespace-nowrap pb-3.5 ${
                  active === f ? "font-bold" : "text-ink"
                }`}
              >
                {f}
              </button>
            ))}
            <span
              className="absolute bottom-0 h-0.5 bg-ink transition-all duration-300 ease-out"
              style={{ left: ink.left, width: ink.width }}
            />
          </div>
        </div>
      </section>

      <section className="px-5 pb-[60px] pt-0 md:px-10 md:pb-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="wgrid grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2">
            {visible.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                data-cursor="view"
                data-tilt
                className="wcard group flex flex-col gap-4"
              >
                <div className="overflow-hidden rounded-[20px]">
                  <Shot className="aspect-[4/3] transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                </div>
                <div className="flex justify-between gap-3 text-sm text-muted">
                  <span>{p.client}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="m-0 font-serif text-[30px] font-bold leading-none md:text-[40px]">
                  {p.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {p.pills.map((pill) => (
                    <Pill key={pill}>{pill}</Pill>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
