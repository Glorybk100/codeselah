"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";
import Shot from "@/components/ui/Shot";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

const PROJECTS = [
  {
    num: "01",
    eyebrow: "JustGains · AI tool",
    title: "AI Program Importer",
    desc: "Turns uploaded training plans (PDFs, docs, spreadsheets) into ready-to-use programs inside the JustGains apps.",
    pills: ["AI vision", "C#", "React"],
    stat: ["70+", "programs imported, no manual checks"],
    rev: false,
  },
  {
    num: "02",
    eyebrow: "Philippe Tinawi · Web app",
    title: "Real Estate Simulator",
    desc: "An investment simulator that runs the numbers on a property as you type, from first idea to full build.",
    pills: ["Next.js", "Supabase", "TypeScript"],
    stat: ["Solo", "design, logic and build"],
    rev: true,
  },
  {
    num: "03",
    eyebrow: "Oh Blimey · Calculator",
    title: "SaaS Pricing Calculator",
    desc: "An interactive pricing calculator that turns a few questions into a clear, accurate quote.",
    pills: ["React", "Tailwind", "Pricing logic"],
    stat: ["[X]+", "quotes generated"],
    rev: false,
  },
];

export default function SelectedWork() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      root.current!.querySelectorAll<HTMLElement>(".fw-row").forEach((row) => {
        const rev = row.dataset.rev === "true";
        const shot = row.querySelector(".fw-shot");
        const text = row.querySelector(".fw-text");
        gsap.from([shot, text], {
          x: (i) => (i === 0 ? (rev ? 50 : -50) : rev ? -50 : 50),
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: row, start: "top 80%" },
        });
        // screenshots drift slower than the text (parallax)
        gsap.fromTo(
          shot,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Selected work"
          title="Things I've built"
          intro="A few projects I'm proud of, from AI tools to calculators clients use every day."
        />
        <div className="flex flex-col gap-[72px]">
          {PROJECTS.map((p) => (
            <div
              key={p.num}
              data-rev={p.rev}
              className={`fw-row grid items-center gap-6 md:grid-cols-[1.25fr_1fr] md:gap-16 ${
                p.rev ? "" : ""
              }`}
            >
              <Shot
                data-cursor="view"
                data-tilt
                className={`fw-shot aspect-[16/10] ${
                  p.rev ? "md:order-2" : ""
                }`}
              />
              <div className="fw-text flex flex-col gap-[18px]">
                <span className="font-serif text-[40px] italic text-lilac-num">
                  {p.num}
                </span>
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                  {p.eyebrow}
                </span>
                <h3 className="m-0 font-serif text-[36px] font-bold leading-[1.02] md:text-[52px]">
                  {p.title}
                </h3>
                <p className="m-0 text-[18px] leading-[1.65]">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.pills.map((pill) => (
                    <Pill key={pill}>{pill}</Pill>
                  ))}
                </div>
                <div className="flex items-baseline gap-3 border-y border-ink/10 py-3.5">
                  <b className="font-serif text-[48px] font-bold leading-none text-plum">
                    {p.stat[0]}
                  </b>
                  <span className="text-sm font-medium">{p.stat[1]}</span>
                </div>
                <Button href="#" variant="link">
                  Read the case study →
                </Button>
              </div>
            </div>
          ))}
          <div>
            <Button href="/work" variant="ghost">
              See all work →
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
