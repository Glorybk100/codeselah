"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Button from "@/components/ui/Button";

const STICKERS = [
  { label: "✦ Full-stack dev", pos: "left-[-28px] top-[20%]", rot: "-6deg" },
  { label: "♪ Dancer", pos: "right-[-24px] top-[38%]", rot: "5deg" },
  { label: "❦ Sci-fi reader", pos: "left-[-18px] bottom-[24%]", rot: "4deg" },
  { label: "¡ Language learner", pos: "right-[-30px] bottom-[9%]", rot: "-4deg" },
];

const TIMELINE = [
  { yr: "2019", h: "Started freelancing", p: "First WordPress sites for companies like TalentTent and Syncurio." },
  { yr: "2023", h: "Into web apps", p: "Moved into full-stack builds with React, Next.js and Node." },
  { yr: "2024", h: "AI work", p: "Added auth and Reddit data to OrygoAI with its lead developer." },
  { yr: "2025", h: "JustGains + big builds", p: "Built the AI Program Importer, the Real Estate Simulator and the Oh Blimey calculator." },
];

const STEPS = [
  { n: "01", h: "Chat", p: "A quick chat (or message) to understand what you need and why." },
  { n: "02", h: "Plan", p: "A short plan: scope, timeline, price. No surprises." },
  { n: "03", h: "Build", p: "Regular updates you can click and try as I go." },
  { n: "04", h: "Launch", p: "Tested, launched, and supported after." },
];

const KIT = [
  { h: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn"] },
  { h: "Backend", items: ["Node.js", "Python", "C#", "Supabase"] },
  { h: "AI", items: ["OpenAI", "Claude", "RAG", "AI vision"] },
  { h: "Tools", items: ["Git", "Vercel", "Figma", "WordPress"] },
];

const num = "font-serif text-[30px] italic text-lilac-num leading-none";

export default function AboutContent() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Intro: photo rises, heading writes in word by word, pills pop one by one
      gsap.from(".ab-photo", { y: 40, autoAlpha: 0, duration: 1, ease: "power3.out" });
      gsap.from(".ab-word", { autoAlpha: 0, y: 16, duration: 0.5, ease: "power2.out", stagger: 0.06, delay: 0.2 });
      gsap.from(".ab-stick", { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.12, delay: 0.6 });
      // pills drift slightly with scroll
      root.current!.querySelectorAll<HTMLElement>(".ab-stick").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 ? 24 : -24,
          ease: "none",
          scrollTrigger: { trigger: ".ab-hero", start: "top top", end: "bottom top", scrub: true },
        });
      });

      // Story: line draws down, years light up
      gsap.from(".tl-line", { scaleY: 0, transformOrigin: "top center", ease: "none", scrollTrigger: { trigger: ".tl", start: "top 75%", end: "bottom 70%", scrub: true } });
      gsap.from(".tl-item", { x: -20, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.2, scrollTrigger: { trigger: ".tl", start: "top 78%" } });

      // Zigzag: centre line grows, steps appear left / right
      gsap.from(".zig-line", { scaleY: 0, transformOrigin: "top center", ease: "none", scrollTrigger: { trigger: ".zig", start: "top 75%", end: "bottom 70%", scrub: true } });
      root.current!.querySelectorAll<HTMLElement>(".zig-z").forEach((el) => {
        gsap.from(el, {
          x: el.dataset.side === "right" ? 50 : -50,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Toolkit: columns rise one by one, list items tick in
      gsap.from(".kit-card", { y: 30, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".kit", start: "top 80%" } });
      gsap.from(".kit-item", { autoAlpha: 0, x: -10, duration: 0.4, ease: "power2.out", stagger: 0.04, scrollTrigger: { trigger: ".kit", start: "top 72%" } });
    },
    { scope: root }
  );

  return (
    <main ref={root}>
      {/* Intro */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="ab-hero mx-auto grid max-w-[1200px] items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
          <div className="relative">
            <div className="ab-photo relative aspect-[4/4.6] overflow-hidden rounded-[200px_200px_24px_24px] bg-lilac-pale">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/photos/casual.webp"
                alt="Glory holding a yoga mat"
                className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom"
                style={{
                  WebkitMaskImage: "linear-gradient(to bottom,#000 80%,transparent 100%)",
                  maskImage: "linear-gradient(to bottom,#000 80%,transparent 100%)",
                }}
              />
            </div>
            {STICKERS.map((s) => (
              <span
                key={s.label}
                className={`ab-stick absolute whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[11px] font-medium shadow-[0_10px_30px_rgba(46,31,71,.1)] md:text-sm ${s.pos}`}
                style={{ transform: `rotate(${s.rot})` }}
              >
                {s.label}
              </span>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
              About me
            </span>
            <h1 className="m-0 font-serif text-[37px] font-bold leading-[.95] md:text-[80px]">
              {"I'm Glory, a developer who cares how things".split(" ").map((w, i) => (
                <span key={i} className="ab-word inline-block">{w}&nbsp;</span>
              ))}
              <span className="ab-word inline-block font-serif italic text-plum">feel.</span>
            </h1>
            <p className="m-0 text-[18px] leading-[1.65]">
              I&apos;ve been freelancing for [X] years, building web apps, AI tools
              and calculators for founders around the world. Off the keyboard I
              dance, read sci-fi, learn languages and watch K-dramas.
            </p>
            <Button href="/contact" variant="primary" className="self-start">
              Start a project →
            </Button>
          </div>
        </div>
      </section>

      {/* Story / timeline */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3">
              <span className={num}>01</span>
              <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
                My story
              </h2>
            </div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              Years are placeholders for now.
            </p>
          </div>

          <div className="tl relative flex flex-col gap-9 pl-7 md:pl-[180px]">
            <span className="tl-line absolute bottom-1.5 top-1.5 left-[5px] w-px bg-lilac md:left-[150px]" />
            {TIMELINE.map((t) => (
              <div key={t.yr} className="tl-item relative">
                <span className="absolute left-[-28px] top-2.5 h-[11px] w-[11px] rounded-full border-2 border-lilac-num bg-white md:left-[-36px]" />
                <span className="mb-1.5 block text-left font-serif text-[26px] font-bold leading-none text-plum md:absolute md:left-[-180px] md:mb-0 md:w-[120px] md:text-right md:text-[34px]">
                  {t.yr}
                </span>
                <h4 className="mb-1.5 mt-0 text-[19px] font-bold">{t.h}</h4>
                <p className="m-0 max-w-[640px] text-[15px] leading-[1.6]">{t.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I work / zigzag */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className={num}>02</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              From hello to launch
            </h2>
          </div>

          <div className="zig relative mx-auto flex max-w-[900px] flex-col">
            <span className="zig-line absolute bottom-5 top-5 left-2 w-px bg-lilac md:left-1/2" />
            {STEPS.map((s, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <div
                  key={s.n}
                  data-side={side}
                  className={`zig-z relative box-border w-auto pb-7 pl-8 md:w-1/2 md:pb-10 ${
                    side === "left" ? "md:px-12 md:text-right" : "md:ml-[50%] md:px-12"
                  }`}
                >
                  <span className="font-serif text-[46px] italic leading-none text-lilac-num">
                    {s.n}
                  </span>
                  <h4 className="my-1.5 text-xl font-bold">{s.h}</h4>
                  <p className="m-0 text-[15px] leading-[1.6]">{s.p}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className={num}>03</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              What I work with
            </h2>
          </div>
          <div className="kit grid grid-cols-2 gap-5 md:grid-cols-4">
            {KIT.map((k) => (
              <div
                key={k.h}
                className="kit-card flex flex-col gap-3 rounded-[24px] border border-ink/[.05] bg-white p-6 shadow-[0_18px_50px_rgba(46,31,71,.07)]"
              >
                <h4 className="m-0 text-xs font-bold uppercase tracking-[.14em] text-plum">
                  {k.h}
                </h4>
                <ul className="m-0 list-none p-0">
                  {k.items.map((it) => (
                    <li
                      key={it}
                      className="kit-item border-b border-ink/[.06] py-1.5 text-base"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
