"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import Shot from "@/components/ui/Shot";
import ProjectCover from "@/components/work/ProjectCover";
import DiscoverPhone from "@/components/work/DiscoverPhone";
import Image from "next/image";
import { cover, getProject, nextProject, PROJECTS } from "@/lib/projects";
import { SCREENS as ALL_SCREENS, PHONE_ONLY } from "@/content/screens";
import { CASE_STUDIES } from "@/content/case-studies";
import { useLenis } from "@/components/SmoothScroll";
import Avatar from "@/components/ui/Avatar";

export default function CaseStudy({ slug }: { slug: string }) {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const project = getProject(slug);
  const next = nextProject(slug);
  const cs = CASE_STUDIES[slug];
  const SCREENS = ALL_SCREENS[slug] ?? [];
  const phoneOnly = PHONE_ONLY.has(slug);
  const heroCover = project ? cover(project) : null;

  // The lighter layout for the website build jobs (Talent Tent, Syncurio).
  const isWebsite = cs.kind === "website";
  // The screens section is 05 "Inside the …" on the full layout, 03 "A look at
  // the site" on the lighter one.
  const screensNum = isWebsite ? "03" : "05";
  const screensHeading = isWebsite
    ? "A look at the site"
    : cs.screensTitle ?? "Inside the app";
  const resultNum = isWebsite ? "04" : "06";

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      if (reduced) return;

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

      // The next three scenes (steps, pull quote, pinned "At a glance") only
      // exist on the full layout; the lighter website pages skip them.
      if (!isWebsite) {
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
      }

      // Inside the app (layout B): the step whose screen is nearest the middle
      // of the viewport is the active one, and the bar under the steps fills
      // with scroll progress through the section. (Under reduced motion we
      // return above, so every step stays at full opacity with its description
      // shown — the state they render in by default.)
      const ipSteps = gsap.utils.toArray<HTMLElement>(".cs-ip-step");
      const ipPanels = gsap.utils.toArray<HTMLElement>(".cs-ip-panel");
      const ipFill = root.current!.querySelector<HTMLElement>(".cs-ip-fill");
      const ipSection = root.current!.querySelector<HTMLElement>(".cs-screens");

      if (ipSteps.length && ipPanels.length) {
        const setActive = (idx: number) => {
          ipSteps.forEach((s, i) => {
            const on = i === idx;
            s.style.opacity = on ? "1" : ".45";
            s.style.backgroundColor = on ? "#fff" : "transparent";
            s.style.borderColor = on ? "#E6DCF7" : "transparent";
            s.style.boxShadow = on ? "0 14px 30px rgba(46,31,71,.07)" : "none";
            const desc = s.querySelector<HTMLElement>(".cs-ip-desc");
            if (desc) desc.style.display = on ? "block" : "none";
          });
        };

        const update = () => {
          const mid = window.innerHeight / 2;
          let best = 0;
          let bestDist = Infinity;
          ipPanels.forEach((p, i) => {
            const r = p.getBoundingClientRect();
            const d = Math.abs(r.top + r.height / 2 - mid);
            if (d < bestDist) {
              bestDist = d;
              best = i;
            }
          });
          setActive(best);
        };

        if (ipSection) {
          ScrollTrigger.create({
            trigger: ipSection,
            start: "top center",
            end: "bottom center",
            onUpdate: (self) => {
              if (ipFill) ipFill.style.width = `${(self.progress * 100).toFixed(1)}%`;
              update();
            },
            onRefresh: update,
          });
        }
        update();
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

  // Clicking a step scrolls to its screen (Lenis where it's running, native
  // smooth scroll otherwise — e.g. reduced motion).
  const goToScreen = (i: number) => {
    const p = root.current?.querySelectorAll<HTMLElement>(".cs-ip-panel")[i];
    if (!p) return;
    if (lenis) lenis.scrollTo(p, { offset: -100 });
    else p.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const num = "font-serif text-[30px] italic text-lilac-num leading-none";
  // The soft gradient panel every screen sits on.
  const panel =
    "overflow-hidden rounded-[18px] md:rounded-[26px] bg-[linear-gradient(140deg,#F4EEFF_0%,#FBF3F8_60%,#FFF4E3_100%)]";

  return (
    <main ref={root}>
      {/* Hero */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
          <div className="grid items-end gap-7 md:grid-cols-[1.3fr_1fr] md:gap-14">
            <div className="flex flex-col gap-5">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                {cs.label}
              </span>
              <h1 className="m-0 font-serif text-[52px] font-bold leading-[.95] md:text-[110px]">
                {cs.title}
              </h1>
              <p className="m-0 text-[18px] leading-[1.65]">{cs.line}</p>
            </div>
            <div className="cs-facts flex flex-col gap-4 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
              {cs.facts.map(([k, v], i, a) => (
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
            <ProjectCover
              cover={heroCover}
              alt={`${project!.title} — main screenshot`}
              ratio="2 / 1"
              sizes="(min-width: 768px) 1200px, 100vw"
              priority
              className="cs-hero-shot"
            />
          ) : (
            <Shot label="Main screenshot" className="cs-hero-shot aspect-[16/8]" />
          )}
        </div>
      </section>

      {/* 01 / 02 — "The problem" + "What I did" on the full layout, or the
          lighter "The work" + "What I built" on the website pages. */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="cs-two mx-auto grid max-w-[1200px] gap-7 md:grid-cols-2 md:gap-14">
          <div className="cs-prob-1">
            <span className={num}>01</span>
            <h3 className="mt-2.5 mb-3.5 font-serif text-[32px] font-bold leading-none md:text-[40px]">
              {isWebsite ? "The work" : "The problem"}
            </h3>
            <p className="m-0 text-[18px] leading-[1.65]">
              {isWebsite ? cs.work : cs.problem}
            </p>
          </div>
          <div className="cs-prob-2">
            <span className={num}>02</span>
            <h3 className="mt-2.5 mb-3.5 font-serif text-[32px] font-bold leading-none md:text-[40px]">
              {isWebsite ? "What I built" : "What I did"}
            </h3>
            <p className="m-0 text-[18px] leading-[1.65]">
              {isWebsite ? cs.built : cs.whatIDid}
            </p>
          </div>
        </div>
      </section>

      {/* How it works + At a glance — full layout only */}
      {!isWebsite && (
      <>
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
            {cs.steps?.map((s) => (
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

      {/* 04 — the pull quote only where the copy has one; otherwise the
          "At a glance" card stands on its own. */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div
          className={`cs-side mx-auto grid max-w-[1200px] items-start gap-7 md:gap-14 ${
            cs.pullQuote ? "md:grid-cols-[1.6fr_1fr]" : ""
          }`}
        >
          {cs.pullQuote ? (
            <div className="flex flex-col gap-5">
              <span className={num}>04</span>
              <p className="cs-pull m-0 font-serif text-[32px] font-medium italic leading-[1.15] md:text-[56px]">
                {`\u201c${cs.pullQuote}\u201d`.split(" ").map((w, i) => (
                  <span key={i} className="cs-pull-word inline-block">
                    {w}&nbsp;
                  </span>
                ))}
              </p>
              <span className="text-[13px] text-muted">
                The whole point, in one line.
              </span>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <span className={num}>04</span>
              <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
                At a glance
              </h2>
            </div>
          )}

          <div
            className={`cs-glance flex flex-col gap-3.5 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)] ${
              cs.pullQuote ? "" : "md:w-full"
            }`}
          >
            {cs.pullQuote && (
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                At a glance
              </span>
            )}
            <div
              className={
                cs.pullQuote
                  ? ""
                  : `grid gap-x-10 md:items-start ${
                      cs.glance?.length === 4
                        ? "gap-y-8 md:grid-cols-2"
                        : "gap-y-2 md:grid-cols-3"
                    }`
              }
            >
              {cs.glance?.map((g, i, a) => {
                // The full-width 2x2 (4 items) lets the card's own padding set
                // the top and bottom edges, so they stay equal; the other
                // glances keep their per-row padding and dividers.
                const twoByTwo = !cs.pullQuote && a.length === 4;
                return (
                <div
                  key={g.b}
                  className={`flex flex-col ${twoByTwo ? "" : "py-3.5"} ${
                    cs.pullQuote
                      ? i === 0
                        ? "border-y border-ink/10"
                        : "border-b border-ink/10"
                      : i < a.length - 1
                        ? "border-b border-ink/10 md:border-b-0"
                        : ""
                  }`}
                >
                  <b className="font-serif text-[32px] font-bold leading-[1.05] text-plum md:text-[46px]">
                    {g.b}
                  </b>
                  <span className="mt-3.5 text-[13px] font-bold uppercase leading-[1.35] tracking-[.06em]">
                    {g.s}
                  </span>
                </div>
                );
              })}
            </div>
            {cs.glanceNote && (
              <span className="text-[13px] text-muted">{cs.glanceNote}</span>
            )}
          </div>
        </div>
      </section>
      </>
      )}

      {/* 05 (full) / 03 (website) — the screens (layout B, sticky steps). On
          laptop the left column lists every screen as a step and stays pinned;
          the active step follows the screen nearest the middle of the viewport
          and a bar below fills with scroll progress. On phone nothing is
          sticky: each step sits directly above its own screen. Works for any
          number of screens. */}
      <section className="cs-screens px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-2.5 md:mb-10">
            <span className={num}>{screensNum}</span>
            <h2 className="m-0 font-serif text-[40px] font-bold leading-none md:text-[64px]">
              {screensHeading}
            </h2>
            {cs.screensIntro && (
              <p className="m-0 mt-1.5 text-[18px] leading-[1.65]">
                {cs.screensIntro}
              </p>
            )}
          </div>

          <div className="md:grid md:grid-cols-[340px_1fr] md:items-start md:gap-14">
            {/* Steps — laptop only, sticky */}
            <div className="hidden md:sticky md:top-[100px] md:flex md:flex-col md:gap-1.5">
              {SCREENS.map((sc, i) => (
                <button
                  key={sc.src}
                  type="button"
                  onClick={() => goToScreen(i)}
                  className="cs-ip-step w-full rounded-2xl border border-transparent px-[18px] py-4 text-left transition-[opacity,background-color,box-shadow] duration-300"
                >
                  <b className="block font-serif text-[26px] font-bold leading-[1.1]">
                    <i className="mr-2 font-serif italic text-lilac-num">
                      {String(i + 1).padStart(2, "0")}
                    </i>
                    {sc.title}
                  </b>
                  <span className="cs-ip-desc mt-1.5 block text-sm leading-[1.5] text-muted">
                    {sc.caption}
                  </span>
                </button>
              ))}
              {/* Progress through the section */}
              <div className="mx-[18px] mt-3.5 h-[3px] rounded-[2px] bg-lilac-pale">
                <div className="cs-ip-fill h-full w-0 rounded-[2px] bg-plum" />
              </div>
            </div>

            {/* Screens, stacked */}
            <div className="flex flex-col gap-10 md:gap-9">
              {SCREENS.map((sc, i) => (
                <div key={sc.src} className="cs-ip-panel">
                  {/* Step above its screen — phone only */}
                  <div className="mb-3.5 md:hidden">
                    <b className="block font-serif text-[26px] font-bold leading-[1.1]">
                      <i className="mr-2 font-serif italic text-lilac-num">
                        {String(i + 1).padStart(2, "0")}
                      </i>
                      {sc.title}
                    </b>
                    <span className="mt-1.5 block text-sm leading-[1.5] text-muted">
                      {sc.caption}
                    </span>
                  </div>

                  <div className={panel + " px-[18px] pt-[22px] md:px-14 md:pt-14"}>
                    {sc.discover ? (
                      // The web screen with the Discover phone beside it.
                      <div className="grid items-end gap-7 md:grid-cols-[1fr_280px]">
                        <Image
                          src={sc.src}
                          alt={sc.title}
                          width={1290}
                          height={1074}
                          sizes="(min-width: 768px) 520px, 100vw"
                          quality={90}
                          className="mb-[22px] block h-auto w-full md:mb-14"
                          style={{ filter: "drop-shadow(0 20px 40px rgba(46,31,71,.14))" }}
                        />
                        <div className="mx-auto mb-[22px] w-full max-w-[280px] md:mb-14">
                          <DiscoverPhone />
                        </div>
                      </div>
                    ) : sc.tall ? (
                      // A very tall full-page export: scroll it inside the panel.
                      <div className="mb-[22px] max-h-[520px] overflow-y-auto md:mb-14 md:max-h-[720px]">
                        <Image
                          src={sc.src}
                          alt={sc.title}
                          width={1604}
                          height={1986}
                          sizes="(min-width: 768px) 760px, 100vw"
                          quality={90}
                          className="block h-auto w-full"
                          style={{ filter: "drop-shadow(0 20px 40px rgba(46,31,71,.14))" }}
                        />
                      </div>
                    ) : phoneOnly ? (
                      // Phone-shaped screenshot: centred at a phone width on the
                      // soft panel, rather than filling it.
                      <div className="mx-auto mb-[22px] w-full max-w-[260px] md:mb-14 md:max-w-[320px]">
                        <Image
                          src={sc.src}
                          alt={sc.title}
                          width={1142}
                          height={2352}
                          sizes="(min-width: 768px) 320px, 260px"
                          quality={90}
                          className="block h-auto w-full"
                          style={{ filter: "drop-shadow(0 20px 40px rgba(46,31,71,.14))" }}
                        />
                      </div>
                    ) : (
                      <Image
                        src={sc.src}
                        alt={sc.title}
                        width={1560}
                        height={900}
                        sizes="(min-width: 768px) 760px, 100vw"
                        quality={90}
                        className="mb-[22px] block h-auto w-full md:mb-14"
                        style={{ filter: "drop-shadow(0 20px 40px rgba(46,31,71,.14))" }}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className={num}>{resultNum}</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              The result
            </h2>
          </div>
          <div className="flex flex-col gap-12">
            {cs.resultNumbers && (
              <div className="flex flex-wrap justify-between gap-6 md:gap-10">
                {cs.resultNumbers.map((r) => (
                  <div key={r.s} className="flex max-w-[320px] flex-col">
                    <b className="font-serif text-[32px] font-bold leading-[1.05] text-plum md:text-[46px]">
                      {r.b}
                    </b>
                    <span className="mt-3.5 text-[13px] font-bold uppercase leading-[1.35] tracking-[.06em]">
                      {r.s}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <p className="m-0 max-w-[820px] text-[18px] leading-[1.65]">
              {cs.resultLine}
            </p>

            {cs.quote && (
              <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
                <p className="m-0 font-serif text-[32px] font-medium italic leading-[1.18] md:text-[40px]">
                  &ldquo;{cs.quote.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 text-left">
                  <Avatar name={cs.quote.name} size={46} className="text-xl" />
                  <div>
                    <b className="block text-[15px]">{cs.quote.name}</b>
                    {cs.quote.org && (
                      <span className="text-[13px] text-muted">{cs.quote.org}</span>
                    )}
                  </div>
                </div>
              </div>
            )}

            {(() => {
              // The chain ends at the last project (Syncurio), which sends you
              // back to all work rather than wrapping round to the first.
              const isLast =
                PROJECTS[PROJECTS.length - 1].slug === slug;
              const href = isLast
                ? "/work"
                : CASE_STUDIES[next.slug]
                  ? `/work/${next.slug}`
                  : null;
              const label = isLast ? "All work" : next.title;
              const inner = (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                      Next project
                    </span>
                    <span className="font-serif text-[38px] font-bold leading-none md:text-[72px]">
                      {label}
                    </span>
                  </div>
                  <span className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-full border border-ink/[.18] text-xl">
                    &rarr;
                  </span>
                </>
              );
              const cls =
                "cs-next flex items-center justify-between gap-5 border-y border-ink/[.12] py-9";
              return href ? (
                <Link href={href} className={cls}>
                  {inner}
                </Link>
              ) : (
                <div className={cls}>{inner}</div>
              );
            })()}
          </div>
        </div>
      </section>
    </main>
  );
}
