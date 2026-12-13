"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Shot from "@/components/ui/Shot";

const STEPS = [
  { n: "1", h: "Upload", p: "Coach drops in a PDF, doc or sheet." },
  { n: "2", h: "Read", p: "Each page becomes an image that AI vision reads." },
  { n: "3", h: "Map", p: "Exercises, sets and reps are matched to the library." },
  { n: "4", h: "Ready", p: "A full program appears, ready to assign." },
];

const SCREENS = [
  { t: "Upload anything", p: "Coaches drag in the file they already have. No templates." },
  { t: "Review the program", p: "Every week, exercise and set, matched to the library." },
  { t: "Assign to clients", p: "One tap and the program lands in the client app." },
];

const RESULTS = [
  { b: "70+", s: "Programs imported", num: 70, suffix: "+" },
  { b: "Hours → min", s: "Time per program" },
  { b: "0", s: "Manual checks", num: 0 },
];

export default function CaseStudy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      if (reduced) {
        // horizontal strip falls back to a normal scroll
        const wrap = root.current!.querySelector<HTMLElement>(".hscroll-wrap");
        if (wrap) wrap.style.overflowX = "auto";
        return;
      }

      // Hero: facts card slides in from the right, main screenshot parallaxes
      gsap.from(".cs-facts", { x: 50, autoAlpha: 0, duration: 0.9, ease: "power3.out" });
      gsap.fromTo(
        ".cs-hero-shot",
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: { trigger: ".cs-hero-shot", start: "top bottom", end: "bottom top", scrub: true },
        }
      );

      // Problem: columns slide in from opposite sides
      gsap.from(".cs-prob-1", { x: -50, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".cs-two", start: "top 80%" } });
      gsap.from(".cs-prob-2", { x: 50, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".cs-two", start: "top 80%" } });

      // Steps: line draws across, each step lights up as you reach it
      gsap.from(".cs-step-line", { scaleX: 0, transformOrigin: "left center", ease: "none", scrollTrigger: { trigger: ".cs-steps", start: "top 75%", end: "bottom 60%", scrub: true } });
      gsap.from(".cs-step", { y: 20, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.18, scrollTrigger: { trigger: ".cs-steps", start: "top 78%" } });

      // Pull quote reveals word by word
      gsap.from(".cs-pull-word", { autoAlpha: 0, y: 12, duration: 0.5, ease: "power2.out", stagger: 0.05, scrollTrigger: { trigger: ".cs-pull", start: "top 82%" } });

      // "At a glance" facts card stays pinned while the text scrolls (desktop)
      if (desktop) {
        ScrollTrigger.create({
          trigger: ".cs-side",
          start: "top 15%",
          endTrigger: ".cs-side",
          end: "bottom 85%",
          pin: ".cs-glance",
          pinSpacing: false,
        });
      }

      // Inside the app: pinned horizontal scroll
      const track = root.current!.querySelector<HTMLElement>(".hscroll");
      const pinSection = root.current!.querySelector<HTMLElement>(".cs-screens");
      if (track && pinSection) {
        const distance = () => track.scrollWidth - window.innerWidth + 40;
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinSection,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      // Result numbers count up (real value is the default text, so reduced
      // motion / no-JS shows "70+" rather than a stuck "0+")
      root.current!.querySelectorAll<HTMLElement>(".cs-count").forEach((el) => {
        const target = Number(el.dataset.to);
        const suffix = el.dataset.suffix ?? "";
        const obj = { v: 0 };
        el.textContent = "0" + suffix;
        gsap.to(obj, {
          v: target,
          duration: 1.2,
          ease: "power1.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
        });
      });

      // Next project slides in on the line
      gsap.from(".cs-next", { x: -30, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".cs-next", start: "top 88%" } });
    },
    { scope: root }
  );

  const num = "font-serif text-[30px] italic text-lilac-num leading-none";

  return (
    <main ref={root}>
      {/* Hero */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
          <div className="grid items-end gap-7 md:grid-cols-[1.3fr_1fr] md:gap-14">
            <div className="flex flex-col gap-5">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                Case study · AI tool
              </span>
              <h1 className="m-0 font-serif text-[52px] font-bold leading-[.95] md:text-[110px]">
                AI Program
                <br />
                Importer
              </h1>
              <p className="m-0 text-[18px] leading-[1.65]">
                Coaches upload a plan in any format. The importer reads it page by
                page and builds the program for them.
              </p>
            </div>
            <div className="cs-facts flex flex-col gap-4 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
              {[
                ["Client", "JustGains"],
                ["Role", "Design + build"],
                ["Stack", "AI vision, C#, React"],
                ["Result", "70+ programs"],
              ].map(([k, v], i, a) => (
                <div
                  key={k}
                  className={`flex justify-between gap-3 text-[15px] ${
                    i < a.length - 1 ? "border-b border-ink/[.08] pb-3" : ""
                  }`}
                >
                  <span className="text-muted">{k}</span>
                  <b>{v}</b>
                </div>
              ))}
            </div>
          </div>
          <Shot label="Main screenshot" className="cs-hero-shot aspect-[16/8]" />
        </div>
      </section>

      {/* Problem / What I did */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="cs-two mx-auto grid max-w-[1200px] gap-7 md:grid-cols-2 md:gap-14">
          <div className="cs-prob-1">
            <span className={num}>01</span>
            <h3 className="mt-2.5 mb-3.5 font-serif text-[32px] font-bold leading-none md:text-[40px]">
              The problem
            </h3>
            <p className="m-0 text-[18px] leading-[1.65]">
              Coaches had training plans in every format: PDFs, Word docs,
              spreadsheets. Typing one into the app by hand took hours, sometimes
              days.
            </p>
          </div>
          <div className="cs-prob-2">
            <span className={num}>02</span>
            <h3 className="mt-2.5 mb-3.5 font-serif text-[32px] font-bold leading-none md:text-[40px]">
              What I did
            </h3>
            <p className="m-0 text-[18px] leading-[1.65]">
              I built an importer that turns each page into an image, reads it with
              AI vision, and maps every exercise, set and rep into a real program.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className={num}>03</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              How it works
            </h2>
          </div>
          <div className="cs-steps relative grid gap-5 md:grid-cols-4">
            <span className="cs-step-line absolute left-[23px] top-0 bottom-0 w-px bg-lilac md:inset-x-0 md:left-0 md:top-[23px] md:h-px md:w-auto" />
            {STEPS.map((s) => (
              <div key={s.n} className="cs-step relative flex flex-col gap-3 pl-16 md:pl-0">
                <span className="absolute left-0 top-0 inline-flex h-[46px] w-[46px] items-center justify-center rounded-full border border-lilac bg-white font-serif text-xl font-bold text-plum md:static">
                  {s.n}
                </span>
                <h4 className="m-0 text-lg font-bold">{s.h}</h4>
                <p className="m-0 text-[15px] leading-[1.55]">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pull quote + At a glance */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="cs-side mx-auto grid max-w-[1200px] items-start gap-7 md:grid-cols-[1.6fr_1fr] md:gap-14">
          <div className="flex flex-col gap-5">
            <span className={num}>04</span>
            <p className="cs-pull m-0 font-serif text-[32px] font-medium italic leading-[1.15] md:text-[56px]">
              {"“Typing one plan into the app took hours. Now it takes minutes.”"
                .split(" ")
                .map((w, i) => (
                  <span key={i} className="cs-pull-word inline-block">
                    {w}&nbsp;
                  </span>
                ))}
            </p>
            <span className="text-[13px] text-muted">The whole point, in one line.</span>
          </div>
          <div className="cs-glance flex flex-col gap-3.5 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
              At a glance
            </span>
            <div className="flex items-baseline gap-3 border-y border-ink/10 py-3.5">
              <b className="font-serif text-[48px] font-bold leading-none text-plum">70+</b>
              <span className="text-sm font-medium">programs imported</span>
            </div>
            <div className="flex items-baseline gap-3 border-b border-ink/10 py-3.5">
              <b className="font-serif text-[48px] font-bold leading-none text-plum">0</b>
              <span className="text-sm font-medium">manual checks needed</span>
            </div>
            <span className="text-[13px] text-muted">Still improving it today.</span>
          </div>
        </div>
      </section>

      {/* Inside the app — pinned horizontal */}
      <section className="cs-screens px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3">
              <span className={num}>05</span>
              <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
                Inside the app
              </h2>
            </div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              Scroll sideways to see each screen on desktop and phone.
            </p>
          </div>
        </div>
        <div className="hscroll-wrap overflow-hidden">
          <div className="hscroll flex gap-7 px-5 md:px-10">
            {SCREENS.map((s, i) => (
              <div key={i} className="flex w-[300px] flex-none flex-col gap-4 md:w-[560px]">
                <div className="relative h-[210px] md:h-[360px]">
                  <Shot label={`Desktop screen ${i + 1}`} className="absolute left-0 top-0 h-[88%] w-[88%]" />
                  <div className="absolute bottom-0 right-0 flex h-[150px] w-[72px] items-center justify-center rounded-2xl border-4 border-ink bg-gradient-to-b from-lilac-pale via-[#FFF9F2] to-[#FFE6EE] text-[9px] text-[#8A7FA0] md:h-[250px] md:w-[120px] md:rounded-[24px] md:border-[6px] md:text-[13px]">
                    Mobile
                  </div>
                </div>
                <h4 className="m-0 text-lg font-bold">{s.t}</h4>
                <p className="m-0 text-[15px] leading-[1.55] text-muted">{s.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className={num}>06</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              The result
            </h2>
          </div>
          <div className="flex flex-col gap-12">
            <div className="flex flex-wrap justify-between gap-6 md:gap-10">
              {RESULTS.map((r) => (
                <div key={r.s} className="flex flex-col">
                  <b className="font-serif text-[40px] font-bold leading-none text-plum md:text-[56px]">
                    {r.num !== undefined ? (
                      <span className="cs-count" data-to={r.num} data-suffix={r.suffix ?? ""}>
                        {r.b}
                      </span>
                    ) : (
                      r.b
                    )}
                  </b>
                  <span className="text-[13px] font-bold uppercase tracking-[.06em]">
                    {r.s}
                  </span>
                </div>
              ))}
            </div>

            <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
              <p className="m-0 font-serif text-[40px] font-medium italic leading-[1.18]">
                &ldquo;Only one of 10+ developers to get the project running.&rdquo;
              </p>
              <div className="flex items-center gap-3 text-left">
                <span className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full bg-lilac-pale font-serif text-xl font-bold text-plum">
                  J
                </span>
                <div>
                  <b className="block text-[15px]">James Greene</b>
                  <span className="text-[13px] text-muted">JustGains</span>
                </div>
              </div>
            </div>

            <Link
              href="/work/real-estate-simulator"
              className="cs-next flex items-center justify-between gap-5 border-y border-ink/[.12] py-9"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                  Next project
                </span>
                <span className="font-serif text-[38px] font-bold leading-none md:text-[72px]">
                  Real Estate Simulator
                </span>
              </div>
              <span className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-full border border-ink/[.18] text-xl">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
