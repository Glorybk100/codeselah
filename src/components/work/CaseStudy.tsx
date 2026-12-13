"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Shot from "@/components/ui/Shot";
import Mockup, { TallMockup } from "@/components/ui/Mockup";
import DancePhones from "@/components/work/DancePhones";
import DiscoverPhone from "@/components/work/DiscoverPhone";
import { cover, getProject, nextProject, screens } from "@/lib/projects";

const STEPS = [
  { n: "1", h: "Upload", p: "The coach drops in a PDF, text or CSV. No templates." },
  {
    n: "2",
    h: "Read",
    p: "For PDFs, each page becomes an image that AI vision reads, tables and all. For CSVs, each cell is read and AI makes sense of it. For text, AI reads it and makes sense of it.",
  },
  {
    n: "3",
    h: "Map",
    p: "Exercises, sets and reps are shaped into a JustGains program, then matched to the JustGains exercise library.",
  },
  { n: "4", h: "Ready", p: "A complete program appears, ready to assign and use." },
];

const RESULTS = [
  { b: "70+", s: "Programs imported", num: 70, suffix: "+" },
  { b: "Hours → one upload", s: "Per program" },
  { b: "Fewer", s: "Manual checks" },
];

export default function CaseStudy({ slug }: { slug: string }) {
  const root = useRef<HTMLElement>(null);
  const project = getProject(slug);
  const next = nextProject(slug);
  const isImporter = slug === "ai-program-importer";
  const isDance = slug === "dance-and-activity-tracking";
  const SCREENS = project ? screens(project) : [];
  const heroCover = project ? cover(project, "hero") : null;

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

      // Phone-only screens (Dance & activities) drift in as they arrive
      gsap.from(".cs-phone", { y: 36, autoAlpha: 0, duration: 0.7, ease: "power3.out", stagger: 0.14, scrollTrigger: { trigger: ".cs-screens", start: "top 75%" } });

      // Next project slides in on the line
      gsap.from(".cs-next", { x: -30, autoAlpha: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".cs-next", start: "top 88%" } });
    },
    { scope: root }
  );

  const num = "font-serif text-[30px] italic text-lilac-num leading-none";

  // Only the AI Program Importer has approved case-study copy. Other projects
  // show their own hero facts; the body below is still the importer's.
  const FACTS: [string, string][] = isImporter
    ? [
        ["Client", "JustGains"],
        ["Role", "Design + build"],
        ["Stack", "AI vision, C#, React"],
        ["Result", "70+ programs imported"],
      ]
    : [
        ...(project?.client ? ([["Client", project.client]] as [string, string][]) : []),
        ["Type", project?.type ?? ""],
        ["Year", project?.year ?? ""],
        ["Stack", project?.tags.join(", ") ?? ""],
      ];

  return (
    <main ref={root}>
      {/* Hero */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
          <div className="grid items-end gap-7 md:grid-cols-[1.3fr_1fr] md:gap-14">
            <div className="flex flex-col gap-5">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                Case study{project ? ` · ${project.type}` : ""}
              </span>
              <h1 className="m-0 font-serif text-[52px] font-bold leading-[.95] md:text-[110px]">
                {project?.title ?? "Case study"}
              </h1>
              <p className="m-0 text-[18px] leading-[1.65]">
                {isImporter
                  ? "Coaches or users upload a training plan in any format. The importer reads it page by page and builds the program for them."
                  : project?.line}
              </p>
            </div>
            <div className="cs-facts flex flex-col gap-4 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
              {FACTS.map(([k, v], i, a) => (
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
          {heroCover ? (
            <Mockup
              src={heroCover}
              alt={`${project!.title} — main screenshot`}
              ratio="2 / 1"
              sizes="(min-width: 768px) 1200px, 100vw"
              priority
              className="cs-hero-shot"
            />
          ) : isDance ? (
            <DancePhones ratio="2 / 1" className="cs-hero-shot" sizes="(min-width: 768px) 320px, 28vw" />
          ) : (
            <Shot label="Main screenshot" className="cs-hero-shot aspect-[16/8]" />
          )}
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
              Coaches or users keep their training plans as PDFs, plain text
              and spreadsheets, each laid out their own way. Typing one into the
              app by hand could take hours, sometimes days.
            </p>
          </div>
          <div className="cs-prob-2">
            <span className={num}>02</span>
            <h3 className="mt-2.5 mb-3.5 font-serif text-[32px] font-bold leading-none md:text-[40px]">
              What I did
            </h3>
            <p className="m-0 text-[18px] leading-[1.65]">
              I designed and built an importer that treats every plan the way a
              person would. Each page becomes an image, AI reads it, and every
              exercise, set and rep is mapped into a real program inside
              JustGains.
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
              {"“Typing one plan into the app took hours, sometimes days. Now it’s one upload.”"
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
              <b className="font-serif text-[48px] font-bold leading-none text-plum">
                Fewer
              </b>
              <span className="text-sm font-medium">manual checks needed</span>
            </div>
            <span className="text-[13px] text-muted">Still improving today.</span>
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
            {SCREENS.length === 0
              ? [0, 1, 2].map((i) => (
                  <div key={i} className="flex w-[300px] flex-none flex-col gap-4 md:w-[560px]">
                    <Shot label={`Screen ${i + 1}`} className="aspect-[16/10]" />
                  </div>
                ))
              : SCREENS.map((sc) => (
                  <div
                    key={sc.src}
                    className={`flex flex-none flex-col gap-4 ${
                      sc.phoneOnly ? "w-[180px] md:w-[280px]" : "w-[300px] md:w-[560px]"
                    }`}
                  >
                    {sc.phoneOnly ? (
                      <Mockup
                        src={sc.src}
                        alt={`${project!.title} — ${sc.title}`}
                        ratio="1 / 2"
                        sizes="(min-width: 768px) 280px, 180px"
                        plain
                        className="cs-phone h-[320px] md:h-[500px]"
                      />
                    ) : sc.tall ? (
                      // A full-page export: scroll it rather than squash it.
                      <TallMockup
                        src={sc.src}
                        alt={`${project!.title} — ${sc.title}`}
                        sizes="(min-width: 768px) 560px, 300px"
                        className="h-[210px] md:h-[360px]"
                      />
                    ) : (
                      <div className="relative h-[210px] md:h-[360px]">
                        <Mockup
                          src={sc.src}
                          alt={`${project!.title} — ${sc.title}`}
                          ratio="16 / 10"
                          sizes="(min-width: 768px) 500px, 270px"
                          className={sc.phone ? "h-[88%] w-[88%]" : "h-full w-full"}
                        />
                        {sc.phone && (
                          <div className="absolute bottom-0 right-0 h-[150px] w-[72px] md:h-[250px] md:w-[120px]">
                            {/* The Discover screen has a scroll capture. */}
                            {sc.title === "Discover" ? (
                              <DiscoverPhone />
                            ) : (
                              <Mockup
                                src={sc.phone}
                                alt={`${project!.title} — ${sc.title} on a phone`}
                                ratio="1 / 2"
                                sizes="(min-width: 768px) 120px, 72px"
                                plain
                                className="h-full w-full"
                              />
                            )}
                          </div>
                        )}
                      </div>
                    )}
                    <h4 className="m-0 text-lg font-bold">{sc.title}</h4>
                    {sc.caption && (
                      <p className="m-0 text-[15px] leading-[1.55] text-muted">
                        {sc.caption}
                      </p>
                    )}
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

            <p className="m-0 max-w-[820px] text-[18px] leading-[1.65]">
              Adding coaches&rsquo; and creators&rsquo; programs to the app is
              now faster and more accurate than doing it by hand, because the
              importer balances AI with fixed, predictable rules.
            </p>

            <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
              <p className="m-0 font-serif text-[40px] font-medium italic leading-[1.18]">
                &ldquo;Out of 10+ devs I&rsquo;ve had work on this project, she
                was the only one who got up and running without help.&rdquo;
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
              href={`/work/${next.slug}`}
              className="cs-next flex items-center justify-between gap-5 border-y border-ink/[.12] py-9"
            >
              <div className="flex flex-col gap-2">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                  Next project
                </span>
                <span className="font-serif text-[38px] font-bold leading-none md:text-[72px]">
                  {next.title}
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
