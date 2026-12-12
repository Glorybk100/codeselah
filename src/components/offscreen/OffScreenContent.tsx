"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/SmoothScroll";

const CHAPTERS = [
  { n: "01", b: "Bookshelf", s: "What I'm reading and loving", id: "bookshelf" },
  { n: "02", b: "Dance", s: "Styles and choreographies", id: "dance" },
  { n: "03", b: "Languages", s: "Words I'm collecting", id: "languages" },
  { n: "04", b: "K-dramas", s: "What I'm watching", id: "kdramas" },
];

const BOOKS = [
  { author: "Andy Weir", title: "Project Hail Mary", bg: "#FFD3E2", take: "Funniest, warmest sci-fi I know." },
  { author: "Andy Weir", title: "The Martian", bg: "#D9CCFF", take: "Problem solving as an adventure." },
  { author: "[Author]", title: "[Book]", bg: "#FFE9A8", take: "[One-line take]" },
  { author: "[Author]", title: "[Book]", bg: "#EEE6FF", take: "[One-line take]" },
];

const LANGS = [
  { lang: "[Language 1]", word: "Hola", meaning: "hello", level: 70 },
  { lang: "[Language 2]", word: "Merci", meaning: "thank you", level: 40 },
  { lang: "[Language 3]", word: "안녕", meaning: "hi", level: 20 },
];

const DRAMAS = [
  { label: "Favourite of all time", title: "[Drama 1]", bg: "linear-gradient(180deg,#FFD3E2,#FFF9F2)" },
  { label: "Watching now", title: "[Drama 2]", bg: "linear-gradient(180deg,#D9CCFF,#FFF9F2)" },
  { label: "Comfort rewatch", title: "[Drama 3]", bg: "linear-gradient(180deg,#FFE9A8,#FFF9F2)" },
  { label: "Up next", title: "[Drama 4]", bg: "linear-gradient(180deg,#EEE6FF,#FFF9F2)" },
];

const h2 = "m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]";
const numCls = "font-serif text-[30px] italic text-lilac-num leading-none";

export default function OffScreenContent() {
  const root = useRef<HTMLElement>(null);
  const lenis = useLenis();

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -20 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // chapter lines draw across
      gsap.from(".chap-line", { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "power3.out", stagger: 0.1, scrollTrigger: { trigger: ".chap", start: "top 85%" } });

      // progress bars fill as they arrive
      root.current!.querySelectorAll<HTMLElement>(".bar-fill").forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: "left center", duration: 1, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });

      // book covers tilt up from flat
      gsap.from(".book-cover", { rotate: -12, y: 24, autoAlpha: 0, transformOrigin: "bottom left", duration: 0.7, ease: "back.out(1.4)", stagger: 0.12, scrollTrigger: { trigger: ".books", start: "top 82%" } });

      // dance word rows move in opposite directions with scroll
      gsap.to(".mq-1", { xPercent: -8, ease: "none", scrollTrigger: { trigger: "#dance", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".mq-2", { xPercent: -14 }, { xPercent: 2, ease: "none", scrollTrigger: { trigger: "#dance", start: "top bottom", end: "bottom top", scrub: true } });

      // k-drama posters rise in a stagger
      gsap.from(".poster", { y: 40, autoAlpha: 0, duration: 0.6, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: ".posters", start: "top 82%" } });
    },
    { scope: root }
  );

  return (
    <main ref={root}>
      {/* Intro + chapters */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">Off-screen</span>
              <h1 className="m-0 font-serif text-[52px] font-bold leading-[.95] text-ink md:text-[110px]">When I&apos;m not coding</h1>
            </div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">The things that keep me curious, calm and a little bit better at my job.</p>
          </div>
          <div className="chap grid gap-5 md:grid-cols-4">
            {CHAPTERS.map((c) => (
              <a key={c.id} href={`#${c.id}`} onClick={(e) => scrollTo(e, c.id)} className="relative flex flex-col gap-2.5 pt-7">
                <span className="chap-line absolute inset-x-0 top-0 block h-0.5 bg-ink" />
                <span className={numCls}>{c.n}</span>
                <b className="font-serif text-[34px] font-bold leading-none md:text-[44px]">{c.b}</b>
                <span className="text-[13px] text-muted">{c.s}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bookshelf */}
      <section id="bookshelf" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>01</span><h2 className={h2}>Bookshelf</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">Favourites first. Mostly sci-fi, mostly Andy Weir lately.</p>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-5 rounded-[24px] border border-ink/[.05] bg-white px-6 py-5 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
            <div className="flex w-16 flex-col justify-between rounded-[6px_14px_14px_6px] bg-blush p-2" style={{ aspectRatio: "2/3" }}>
              <span className="text-[8px] font-bold uppercase tracking-[.12em]">Weir</span>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-[.14em] text-plum">Currently reading</span>
              <span className="font-serif text-[30px] italic">Project Hail Mary</span>
              <span className="text-[13px] text-muted">Andy Weir · second time · 62% through</span>
            </div>
            <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-lilac-pale">
              <i className="bar-fill block h-full rounded-full bg-lilac-num" style={{ width: "62%" }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6" data-cursor="book">
            {BOOKS.map((b, i) => (
              <div key={i} className="flex flex-col gap-3">
                <div className="book-cover flex flex-col justify-between rounded-[6px_14px_14px_6px] p-4 shadow-[0_18px_40px_rgba(46,31,71,.14),inset_6px_0_0_rgba(0,0,0,.06)] md:p-[18px]" style={{ aspectRatio: "2/3", background: b.bg }}>
                  <span className="text-[11px] font-bold uppercase tracking-[.12em]">{b.author}</span>
                  <b className="font-serif text-lg leading-[1.02] md:text-[28px]">{b.title}</b>
                </div>
                <p className="m-0 text-sm leading-[1.5]">{b.take}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dance */}
      <section id="dance" className="overflow-hidden px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>02</span><h2 className={h2}>Dance</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">How I switch off and reset. Same patience I bring to debugging, just with music.</p>
          </div>
        </div>
        <div className="mq-1 -mx-5 flex gap-4 whitespace-nowrap font-serif text-[46px] font-bold leading-[1.05] md:-mx-10 md:gap-7 md:text-[90px]">
          <span>[Style]</span><i className="font-medium text-lilac-num">✦</i><span>Rhythm</span><i className="font-medium text-lilac-num">✦</i><span>[Style]</span><i className="font-medium text-lilac-num">✦</i><span>Practice</span>
        </div>
        <div className="mq-2 -mx-5 mb-10 flex gap-4 whitespace-nowrap font-serif text-[46px] font-bold leading-[1.05] md:-mx-10 md:gap-7 md:text-[90px]">
          <i className="font-medium text-lilac-num">Joy</i><span>✦</span><i className="font-medium text-lilac-num">[Style]</i><span>✦</span><i className="font-medium text-lilac-num">Patience</i><span>✦</span><i className="font-medium text-lilac-num">Music</i>
        </div>
        <div className="mx-auto grid max-w-[900px] gap-7 md:grid-cols-2">
          {[
            { h: "Styles I dance", items: [["[Style 1]", "Most weeks"], ["[Style 2]", "Learning"], ["[Style 3]", "For fun"]] },
            { h: "Choreographies I've done or love", items: [["[Choreography 1]", "[Song / choreographer]"], ["[Choreography 2]", "[Song / choreographer]"], ["[Choreography 3]", "[Song / choreographer]"]] },
          ].map((c) => (
            <div key={c.h} className="rounded-[24px] border border-ink/[.05] bg-white p-[26px] shadow-[0_18px_50px_rgba(46,31,71,.07)]">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">{c.h}</span>
              <ul className="m-0 mt-3 list-none p-0">
                {c.items.map(([a, b2], i) => (
                  <li key={i} className="flex justify-between gap-3 border-t border-ink/[.08] py-3 text-base">
                    <span>{a}</span><span className="text-[13px] text-muted">{b2}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section id="languages" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>03</span><h2 className={h2}>Languages</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">Learning slowly, one awkward sentence at a time.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {LANGS.map((l) => (
              <div key={l.lang} className="group flex flex-col gap-4 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">{l.lang}</span>
                <span className="relative block h-[54px] [perspective:600px]">
                  <span className="absolute inset-0 font-serif text-[54px] italic leading-none text-plum transition-all duration-500 [backface-visibility:hidden] group-hover:[transform:rotateX(90deg)] group-hover:opacity-0">{l.word}</span>
                  <span className="absolute inset-0 font-serif text-[40px] italic leading-none text-plum opacity-0 transition-all duration-500 [transform:rotateX(-90deg)] group-hover:[transform:rotateX(0)] group-hover:opacity-100">{l.meaning}</span>
                </span>
                <span className="text-[13px] text-muted">favourite word · {l.meaning}</span>
                <div className="h-2 overflow-hidden rounded-full bg-lilac-pale">
                  <i className="bar-fill block h-full rounded-full bg-lilac-num" style={{ width: `${l.level}%` }} />
                </div>
                <span className="text-[13px] text-muted">Level: {l.level}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K-dramas */}
      <section id="kdramas" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>04</span><h2 className={h2}>K-dramas</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">The ones I&apos;d recommend to anyone.</p>
          </div>
          <div className="posters grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5">
            {DRAMAS.map((d, i) => (
              <div key={i} className="poster flex flex-col justify-end gap-1.5 rounded-2xl p-4 shadow-[0_18px_40px_rgba(46,31,71,.12)]" style={{ aspectRatio: "2/3", background: d.bg }}>
                <span className="text-[10px] font-bold uppercase tracking-[.14em] text-plum">{d.label}</span>
                <b className="font-serif text-lg leading-[1.05] md:text-2xl">{d.title}</b>
                <span className="text-xs font-medium">[Year] · [Genre]</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
