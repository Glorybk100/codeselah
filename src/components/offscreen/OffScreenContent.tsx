"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useLenis } from "@/components/SmoothScroll";
import YouTubeCard from "@/components/ui/YouTubeCard";

const CHAPTERS = [
  { n: "01", b: "Dance", s: "Styles and choreographies", id: "dance" },
  { n: "02", b: "Languages", s: "What I'm learning", id: "languages" },
  { n: "03", b: "K-dramas", s: "What I'm watching", id: "k-dramas" },
  { n: "04", b: "Bookshelf", s: "What I'm reading and loving", id: "bookshelf" },
];

const STYLES = ["Hip hop", "Afro", "K-pop"];

const CHOREOGRAPHERS = ["Bada Lee", "Latrice Kabamba"];

// Choreographies Glory has done and loved (copy/dance-videos.md).
const CHOREO = [
  { id: "Q9KgI6GVGU0", title: "Chili", credit: "Bada Lee" },
  { id: "0lXwMdnpoFQ", title: "Illusion", credit: "Bada Lee" },
  { id: "TlgGKILvbxY", title: "Candyman", credit: "Bada Lee" },
  { id: "F2uUs9MKDyA", title: "Cream Soda", credit: "EXO · choreo by Kasper" },
  { id: "h9mSxwC76bM", title: "Rodeo", credit: "Bada Lee", vertical: true },
];

// Name and status only — no levels, bars or favourite words.
const LANGS = [
  { lang: "Chinese", status: "Learning" },
  { lang: "Korean", status: "Learning" },
  { lang: "Spanish", status: "Learning" },
  { lang: "Tagalog", status: "Learning" },
  { lang: "Japanese", status: "Someday soon" },
];

const DRAMAS = [
  { title: "Welcome to Waikiki", bg: "linear-gradient(180deg,#FFD3E2,#FFF9F2)" },
  { title: "Partners for Justice", bg: "linear-gradient(180deg,#D9CCFF,#FFF9F2)" },
  { title: "Typhoon Family", bg: "linear-gradient(180deg,#FFE9A8,#FFF9F2)" },
  { title: "Our Unwritten Seoul", bg: "linear-gradient(180deg,#EEE6FF,#FFF9F2)" },
  { title: "Daily Dose of Sunshine", bg: "linear-gradient(180deg,#FFD3E2,#EEE6FF)" },
];

const BOOKS = [
  {
    author: "Andy Weir",
    title: "The Martian",
    bg: "#D9CCFF",
    take: "One of my favourite fiction books, and I loved the movie too. It has a special place in my heart, with a lot of nostalgia around it.",
  },
  {
    author: "Lao Tzu",
    title: "Tao Te Ching",
    bg: "#FFE9A8",
    take: "A small book I read slowly and come back to when I need to remember to chill.",
  },
  {
    author: "Henry Hazlitt",
    title: "The Way to Will-Power",
    bg: "#EEE6FF",
    take: "An old, short book about doing the thing even when you don't feel like it.",
  },
  {
    author: "Abigail Hing Wen",
    title: "Loveboat, Taipei",
    bg: "#FFD3E2",
    take: "A summer in Taipei, a lot of drama, and I love the story.",
  },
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

      {/* 01 Dance */}
      <section id="dance" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>01</span><h2 className={h2}>Dance</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              I&apos;ve been in love with dance for a long time but started
              dancing late. It&apos;s one of my most favourite things to do.
            </p>
          </div>

          <div className="mb-10 grid gap-7 md:grid-cols-2">
            {[
              { h: "Styles I dance and train in", items: STYLES },
              { h: "Favourite choreographers right now", items: CHOREOGRAPHERS },
            ].map((c) => (
              <div key={c.h} className="rounded-[24px] border border-ink/[.05] bg-white p-[26px] shadow-[0_18px_50px_rgba(46,31,71,.07)]">
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">{c.h}</span>
                <ul className="m-0 mt-3 list-none p-0">
                  {c.items.map((item) => (
                    <li key={item} className="border-t border-ink/[.08] py-3 text-base">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <span className="mb-5 block text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            Choreographies I&apos;ve done and loved
          </span>
          <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:grid-cols-3">
            {CHOREO.map((c) => (
              <YouTubeCard key={c.id} {...c} />
            ))}
          </div>
          <p className="m-0 mt-6 text-[15px] text-muted">
            And many more, still learning new ones.
          </p>
        </div>
      </section>

      {/* 02 Languages */}
      <section id="languages" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>02</span><h2 className={h2}>Languages</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">Learning slowly, one awkward sentence at a time.</p>
          </div>
          <div className="grid grid-cols-2 gap-5 md:grid-cols-5">
            {LANGS.map((l) => (
              <div key={l.lang} className="lang-card flex flex-col gap-2 rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
                <b className="font-serif text-[30px] font-bold leading-none md:text-[34px]">{l.lang}</b>
                <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">{l.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 K-dramas */}
      <section id="k-dramas" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>03</span><h2 className={h2}>K-dramas</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              The ones I&apos;d recommend to anyone, and rewatch more than
              I&apos;d like to admit.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-5 rounded-[24px] border border-ink/[.05] bg-white px-6 py-5 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
            <div className="flex w-16 flex-col justify-end rounded-2xl p-2 shadow-[0_10px_24px_rgba(46,31,71,.12)]" style={{ aspectRatio: "2/3", background: "linear-gradient(180deg,#D9CCFF,#FFF9F2)" }} />
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-[.14em] text-plum">Watching now</span>
              <span className="font-serif text-[30px] italic">Miss Day and Night</span>
            </div>
          </div>

          <span className="mb-5 block text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            All-time favourites
          </span>
          <div className="posters grid grid-cols-2 gap-3.5 md:grid-cols-5 md:gap-5">
            {DRAMAS.map((d) => (
              <div key={d.title} className="poster flex flex-col justify-end gap-1.5 rounded-2xl p-4 shadow-[0_18px_40px_rgba(46,31,71,.12)]" style={{ aspectRatio: "2/3", background: d.bg }}>
                <b className="font-serif text-lg leading-[1.05] md:text-2xl">{d.title}</b>
              </div>
            ))}
          </div>
          <p className="m-0 mt-6 text-[15px] text-muted">
            Also my comfort rewatches. I&apos;ve lost count.
          </p>
        </div>
      </section>

      {/* 04 Bookshelf */}
      <section id="bookshelf" className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3"><span className={numCls}>04</span><h2 className={h2}>Bookshelf</h2></div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
              Mostly fiction (a lot of sci-fi), a little philosophy, and one very
              good romance (even though I preferred the movie&apos;s plot).
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-5 rounded-[24px] border border-ink/[.05] bg-white px-6 py-5 shadow-[0_18px_50px_rgba(46,31,71,.07)]">
            <div className="flex w-16 flex-col justify-between rounded-[6px_14px_14px_6px] bg-blush p-2" style={{ aspectRatio: "2/3" }}>
              <span className="text-[8px] font-bold uppercase tracking-[.12em]">Weir</span>
            </div>
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-[11px] font-bold uppercase tracking-[.14em] text-plum">Currently reading</span>
              <span className="font-serif text-[30px] italic">Project Hail Mary</span>
              <span className="text-[13px] text-muted">Andy Weir · 30%</span>
            </div>
            <div className="h-2 w-full max-w-[200px] overflow-hidden rounded-full bg-lilac-pale">
              <i className="bar-fill block h-full rounded-full bg-lilac-num" style={{ width: "30%" }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6" data-cursor="book">
            {BOOKS.map((b) => (
              <div key={b.title} className="flex flex-col gap-3">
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
    </main>
  );
}
