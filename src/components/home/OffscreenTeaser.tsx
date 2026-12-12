"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";

const BOOKS = [
  { label: "THE MARTIAN", h: "79%", bg: "#D9CCFF", color: "#2E1F47" },
  { label: "PROJECT HAIL MARY", h: "92%", bg: "#FFD3E2", color: "#2E1F47" },
  { label: "[BOOK]", h: "69%", bg: "#FFE9A8", color: "#2E1F47" },
  { label: "[BOOK]", h: "85%", bg: "#2E1F47", color: "#FBF9F6" },
  { label: "[BOOK]", h: "74%", bg: "#EEE6FF", color: "#2E1F47" },
];

export default function OffscreenTeaser() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // books drop onto the shelf one by one
      gsap.from(root.current!.querySelectorAll(".spine-item"), {
        y: -60,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".shelf", start: "top 80%" },
      });
      // the note swings in
      gsap.from(".shelf-note", {
        rotate: -10,
        autoAlpha: 0,
        y: -14,
        transformOrigin: "top right",
        duration: 0.7,
        ease: "back.out(1.6)",
        scrollTrigger: { trigger: ".shelf", start: "top 70%" },
      });
    },
    { scope: root }
  );

  // Each card plays its own little animation when tapped (details to come).
  const tap = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // TODO: replace with each card's bespoke animation once Glory provides details.
    gsap.fromTo(
      e.currentTarget,
      { scale: 0.97 },
      { scale: 1, duration: 0.4, ease: "back.out(2)" }
    );
  };

  const spine =
    "spine-item flex items-center justify-center rounded-[4px_4px_2px_2px] text-[9px] font-bold tracking-[.08em] [writing-mode:vertical-rl] [transform:rotate(180deg)] w-[34px] md:w-[52px] md:text-[12px]";

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid items-end gap-8 md:grid-cols-[0.8fr_1.4fr] md:gap-14">
          {/* Left: intro + mini cards */}
          <div className="flex flex-col gap-[18px]">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
              Off-screen
            </span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] text-ink md:text-[72px]">
              Off the keyboard
            </h2>
            <p className="m-0 text-[18px] leading-[1.65]">
              I read a lot of sci-fi, dance to switch off, collect languages
              slowly and never say no to a good K-drama.
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {/* Dance */}
              <button
                onClick={tap}
                className="flex flex-col gap-2.5 rounded-[20px] border border-ink/[.05] bg-white p-4 text-left shadow-[0_18px_50px_rgba(46,31,71,.07)]"
              >
                <div className="flex h-16 items-end justify-center gap-[5px] overflow-hidden rounded-xl bg-[#FBF7FF] p-2.5">
                  {[
                    ["40%", "#D9CCFF"],
                    ["80%", "#FFD3E2"],
                    ["100%", "#B9A8E8"],
                    ["55%", "#FFE9A8"],
                    ["85%", "#D9CCFF"],
                    ["45%", "#FFD3E2"],
                    ["70%", "#B9A8E8"],
                  ].map(([h, bg], i) => (
                    <i
                      key={i}
                      className="block w-2 rounded-full"
                      style={{ height: h, background: bg }}
                    />
                  ))}
                </div>
                <b>Dance</b>
                <span className="text-[13px] text-muted">[Style] · [Choreography]</span>
              </button>

              {/* Languages */}
              <button
                onClick={tap}
                className="flex flex-col gap-2.5 rounded-[20px] border border-ink/[.05] bg-white p-4 text-left shadow-[0_18px_50px_rgba(46,31,71,.07)]"
              >
                <div className="flex h-16 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#FBF7FF] p-2.5">
                  <span className="font-serif text-[22px] italic text-plum">Hola</span>
                  <span className="font-serif text-base font-bold">Bonjour</span>
                  <span className="font-serif text-[15px] italic text-lilac-num">Olá</span>
                </div>
                <b>Languages</b>
                <span className="text-[13px] text-muted">[Language] · [Language]</span>
              </button>

              {/* K-dramas */}
              <button
                onClick={tap}
                className="flex flex-col gap-2.5 rounded-[20px] border border-ink/[.05] bg-white p-4 text-left shadow-[0_18px_50px_rgba(46,31,71,.07)]"
              >
                <div className="flex h-16 items-center justify-center overflow-hidden rounded-xl bg-[#FBF7FF] p-2.5">
                  <span className="flex h-10 w-[54px] items-center justify-center rounded-lg bg-ink text-base text-blush shadow-[inset_0_0_0_4px_#2E1F47]">
                    ♥
                  </span>
                </div>
                <b>K-dramas</b>
                <span className="text-[13px] text-muted">Watching: [Drama]</span>
              </button>
            </div>

            <span className="text-[13px] text-muted">
              Each card plays a little animation when tapped (details to come).
            </span>
          </div>

          {/* Right: bookshelf + note */}
          <div className="relative" data-cursor="book">
            <div className="shelf relative flex h-[220px] items-end gap-[5px] rounded-b-[6px] border-b-[10px] border-[#E6DCF7] px-2.5 md:h-[300px] md:gap-2 md:px-6">
              {BOOKS.map((b, i) => (
                <span
                  key={i}
                  className={spine}
                  style={{ height: b.h, background: b.bg, color: b.color }}
                >
                  {b.label}
                </span>
              ))}
              <span className="spine-item ml-[30px] flex h-[78%] origin-bottom-left items-end [transform:rotate(-12deg)] md:ml-[46px]">
                <span
                  className="flex h-full items-center justify-center rounded-[4px_4px_2px_2px] border border-[#E6DCF7] text-[9px] font-bold tracking-[.08em] [writing-mode:vertical-rl] [transform:rotate(180deg)] w-[34px] md:w-[52px] md:text-[12px]"
                  style={{ background: "#FFF9F2", color: "#2E1F47" }}
                >
                  [BOOK]
                </span>
              </span>
            </div>

            <div className="shelf-note rounded-[20px] border border-ink/[.05] bg-white p-4 shadow-[0_18px_50px_rgba(46,31,71,.07)] max-md:mt-4 md:absolute md:right-4 md:top-5 md:max-w-[220px] md:rotate-3">
              <span className="text-[11px] font-bold uppercase tracking-[.14em] text-plum">
                Currently reading
              </span>
              <div className="mt-1.5 font-serif text-[26px] italic">
                Project Hail Mary
              </div>
              <div className="text-[13px] text-muted">Andy Weir · second time</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
