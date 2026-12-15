"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";

// Shelf spines, as in design/pages/home-offkeyboard-cards-*.html
const BOOKS = [
  { label: "THE MARTIAN", h: "79%", bg: "#D9CCFF", color: "#2E1F47" },
  { label: "TAO TE CHING", h: "69%", bg: "#FFD3E2", color: "#2E1F47" },
  { label: "WILL-POWER", h: "86%", bg: "#2E1F47", color: "#FBF9F6" },
  { label: "LOVEBOAT, TAIPEI", h: "92%", bg: "#FFE9A8", color: "#2E1F47" },
  { label: "HAIL MARY", h: "76%", bg: "#EEE6FF", color: "#2E1F47" },
];

const HELLOS = [
  { word: "\u4f60\u597d", lang: "Chinese" },
  { word: "\uc548\ub155", lang: "Korean" },
  { word: "Hola", lang: "Spanish" },
  { word: "Kumusta", lang: "Tagalog" },
];

const card =
  "mc relative flex flex-col gap-2.5 rounded-[24px] border border-ink/[.05] bg-white p-4 pb-[18px] shadow-[0_18px_50px_rgba(46,31,71,.07)] transition-transform duration-[350ms] hover:-translate-y-1";
const vis =
  "vis relative flex h-[150px] items-center justify-center overflow-hidden rounded-2xl bg-[#FBF7FF] md:h-[160px]";
const more =
  "mt-1 w-fit text-[13px] font-bold text-plum underline-offset-4 hover:underline";

export default function OffscreenTeaser() {
  const root = useRef<HTMLElement>(null);
  // One timeline per card, built once and replayed on hover / focus / tap.
  const tls = useRef<Record<string, gsap.core.Timeline>>({});

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!reduced) {
        // Shelf: books drop on one by one, the note swings in.
        gsap.from(root.current!.querySelectorAll(".spine-item"), {
          y: -60,
          autoAlpha: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".shelf", start: "top 80%" },
        });
        gsap.from(".shelf-note", {
          rotate: -10,
          autoAlpha: 0,
          y: -14,
          transformOrigin: "top right",
          duration: 0.7,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".shelf", start: "top 70%" },
        });
      }

      // With reduced motion each card keeps its static state: counts plain,
      // the first hello showing, the ticket tilted at 07 and no stamp.
      if (reduced) return;

      const q = (sel: string) => root.current!.querySelectorAll(sel);

      // Dance: the counts bounce one by one on the beat, 0.3s apart, looping.
      const beat = gsap.timeline({ repeat: -1, paused: true });
      q(".cnt-n").forEach((el, i) => {
        beat.to(
          el,
          {
            keyframes: [
              { y: -10, scale: 1.25, color: "#6B4FA8", duration: 0.12, ease: "power2.out" },
              { y: 0, scale: 1, color: "#B9A8E8", duration: 0.24, ease: "power2.in" },
            ],
          },
          i * 0.3
        );
      });
      beat.to({}, { duration: 0.3 }, 1.2); // the "and a..." rest before it loops
      tls.current.dance = beat;

      // Languages: each hello fades up in, holds, then leaves upwards.
      const cyc = gsap.timeline({ repeat: -1, paused: true });
      // Hide every word at the start of each cycle, so a restart can never
      // leave a stale word showing under the new ones (immediateRender:false
      // keeps the first hello visible before any hover).
      cyc.set(q(".hi-word"), { autoAlpha: 0, immediateRender: false }, 0);
      q(".hi-word").forEach((el, i) => {
        cyc.fromTo(
          el,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
            // Without this the paused timeline renders its "from" state as
            // soon as it's built, hiding the first hello before any hover.
            immediateRender: false,
          },
          i * 1.2
        ).to(el, { autoAlpha: 0, y: -14, duration: 0.3, ease: "power2.in" }, i * 1.2 + 0.9);
      });
      tls.current.languages = cyc;

      // K-dramas: the ticket straightens and grows, the episode ticks
      // 07 -> 08 -> 09, and the binge stamp pops onto the corner.
      const kd = gsap.timeline({ paused: true });
      kd.to(".tix", { rotate: 0, scale: 1.03, duration: 0.5, ease: "power2.out" }, 0)
        .set(".roll-strip", { y: -30 }, 0.8)
        .set(".roll-strip", { y: -60 }, 1.6)
        .to(".stamp", { scale: 1, rotate: 8, duration: 0.4, ease: "back.out(2.4)" }, 0.3);
      tls.current.kdramas = kd;

      // Laptop hovers and keyboard focus; phones tap. Listeners live here with
      // the timelines rather than as React props, so the ref is only ever read
      // inside an event.
      const play = (key: string) => {
        const tl = tls.current[key];
        if (!tl) return;
        if (key === "kdramas") tl.play();
        else if (!tl.isActive()) tl.restart();
      };

      const stop = (key: string) => {
        const tl = tls.current[key];
        if (!tl) return;
        if (key === "kdramas") {
          tl.reverse();
          return;
        }
        tl.pause(0);
        // Put the looping targets back to the card's static state.
        if (key === "dance") {
          gsap.set(root.current!.querySelectorAll(".cnt-n"), { clearProps: "all" });
        } else {
          root.current!
            .querySelectorAll<HTMLElement>(".hi-word")
            .forEach((el, i) => {
              // Clear and set opacity in separate steps: in one set, clearProps
              // runs last and would strip the autoAlpha we just applied, leaving
              // every word visible (stacked).
              gsap.set(el, { clearProps: "all" });
              gsap.set(el, { autoAlpha: i === 0 ? 1 : 0 });
            });
        }
      };

      const cards = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-anim]"));
      const bound = cards.map((el) => {
        const key = el.dataset.anim!;
        const on = () => play(key);
        const off = () => stop(key);
        el.addEventListener("pointerenter", on);
        el.addEventListener("pointerleave", off);
        el.addEventListener("focusin", on);
        el.addEventListener("focusout", off);
        el.addEventListener("click", on);
        return () => {
          el.removeEventListener("pointerenter", on);
          el.removeEventListener("pointerleave", off);
          el.removeEventListener("focusin", on);
          el.removeEventListener("focusout", off);
          el.removeEventListener("click", on);
        };
      });

      return () => bound.forEach((off) => off());
    },
    { scope: root }
  );

  const spine =
    "spine-item flex w-[30px] items-center justify-center rounded-[4px_4px_2px_2px] text-[9px] font-bold tracking-[.08em] [writing-mode:vertical-rl] [transform:rotate(180deg)] md:text-[10px]";

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        {/* Heading block + bookshelf */}
        <div className="mb-7 grid items-end gap-7 md:grid-cols-[1fr_1.15fr] md:gap-14">
          <div className="flex flex-col gap-[18px]">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
              Off-screen
            </span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] text-ink md:text-[72px]">
              Off the keyboard
            </h2>
            <p className="m-0 text-[18px] leading-[1.65]">
              When I&apos;m not coding, I&apos;m dancing, learning languages,
              reading books (love sci-fi) or deep in a K-drama.
            </p>
            <Link
              href="/off-screen"
              className="w-fit self-start border-b-[1.5px] border-lilac pb-0.5 text-[17px] font-bold"
            >
              Get to know me &rarr;
            </Link>
          </div>

          <div className="relative" data-cursor="book">
            <div className="shelf relative flex h-[220px] items-end gap-2 rounded-b-[6px] border-b-[10px] border-[#E6DCF7] px-6 md:h-[300px]">
              {BOOKS.map((b) => (
                <span
                  key={b.label}
                  className={spine}
                  style={{ height: b.h, background: b.bg, color: b.color }}
                >
                  {b.label}
                </span>
              ))}
            </div>
            <Link
              href="/off-screen#bookshelf"
              className="shelf-note block rounded-[20px] border border-ink/[.05] bg-white px-[18px] py-4 shadow-[0_18px_50px_rgba(46,31,71,.07)] max-md:mt-4 md:absolute md:right-4 md:top-5 md:max-w-[220px] md:rotate-3"
            >
              <span className="text-[11px] font-bold uppercase tracking-[.14em] text-plum">
                Currently reading
              </span>
              <div className="mt-1.5 font-serif text-[26px] italic">
                Project Hail Mary
              </div>
              <div className="text-[13px] text-muted">Andy Weir &middot; 30% in</div>
            </Link>
          </div>
        </div>

        {/* Three cards */}
        <div className="grid gap-3.5 md:grid-cols-3 md:gap-[18px]">
          {/* Dance */}
          <div data-anim="dance" tabIndex={0} className={card}>
            <div className={vis}>
              <div className="flex gap-4 font-serif text-[54px] font-bold leading-none text-lilac-num">
                {["5", "6", "7", "8"].map((n) => (
                  <span key={n} className="cnt-n inline-block">
                    {n}
                  </span>
                ))}
              </div>
              <span className="absolute bottom-3.5 text-[11px] font-bold uppercase tracking-[.12em] text-lilac-num">
                and a&hellip;
              </span>
            </div>
            <b>Dance</b>
            <span className="text-[13px] text-muted">Hip hop &middot; Afro &middot; K-pop</span>
            <Link href="/off-screen#dance" className={more}>
              See more &rarr;
            </Link>
          </div>

          {/* Languages */}
          <div data-anim="languages" tabIndex={0} className={card}>
            <div className={vis}>
              <div className="relative h-20 w-full">
                {HELLOS.map((h, i) => (
                  <span
                    key={h.lang}
                    className="hi-word absolute inset-0 flex flex-col items-center justify-center font-serif text-[46px] font-bold leading-none text-ink"
                    style={{ opacity: i === 0 ? 1 : 0 }}
                  >
                    {h.word}
                    <small className="mt-2 font-sans text-[11px] font-bold uppercase tracking-[.12em] text-lilac-num">
                      {h.lang}
                    </small>
                  </span>
                ))}
              </div>
            </div>
            <b>Languages</b>
            <span className="text-[13px] text-muted">
              Chinese &middot; Korean &middot; Spanish &middot; Tagalog
            </span>
            <Link href="/off-screen#languages" className={more}>
              See more &rarr;
            </Link>
          </div>

          {/* K-dramas */}
          <div data-anim="kdramas" tabIndex={0} className={card}>
            <div className={vis}>
              <div className="tix relative flex items-stretch rounded-xl border border-[#E6DCF7] bg-white shadow-[0_10px_22px_rgba(46,31,71,.08)] [transform:rotate(-3deg)]">
                <div className="flex flex-col gap-1 border-r-2 border-dashed border-[#E6DCF7] px-4 py-3.5">
                  <small className="text-[10px] font-bold uppercase tracking-[.12em] text-plum">
                    Now watching
                  </small>
                  <b className="font-serif text-[22px] leading-[1.05]">
                    Miss Day
                    <br />
                    and Night
                  </b>
                </div>
                <div className="flex flex-col items-center justify-center rounded-r-[11px] bg-lilac-pale px-3.5 py-3">
                  <small className="text-[9px] font-bold tracking-[.12em] text-muted">
                    EP
                  </small>
                  <div className="h-[30px] overflow-hidden font-serif text-[28px] font-bold leading-[30px]">
                    <span className="roll-strip block">
                      <i className="block not-italic">07</i>
                      <i className="block not-italic">08</i>
                      <i className="block not-italic">09</i>
                    </span>
                  </div>
                </div>
                <span
                  className="stamp absolute -right-2.5 -top-3.5 rounded-full bg-pink px-2.5 py-[5px] text-[11px] font-bold text-ink"
                  style={{ transform: "scale(0) rotate(-10deg)" }}
                >
                  &hearts; binge mode
                </span>
              </div>
            </div>
            <b>K-dramas</b>
            <span className="text-[13px] text-muted">
              Watching now: Miss Day and Night
            </span>
            <Link href="/off-screen#k-dramas" className={more}>
              See more &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
