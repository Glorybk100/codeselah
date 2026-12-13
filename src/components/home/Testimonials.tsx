"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";

// Real client quotes. Word for word — never reword these.
const QUOTES = [
  {
    quote:
      "Out of 10+ devs I've had work on this project, she was the only one who got up and running without help.",
    name: "James Greene",
    org: "JustGains",
  },
  {
    quote: "The quality of the web app delivered exceeded expectations.",
    name: "Philippe Tinawi",
    org: "Real Estate Simulator",
  },
  {
    quote:
      "Glory is very responsive, quick to resolve feedback, and ready to answer all the little unexpected questions that pop up along the way.",
    name: "Steve Ferris",
    org: "Backlight",
  },
  {
    quote: "Glory delivered on time and developed with skill and precision.",
    name: "Rob Ernest",
    org: "",
  },
  {
    quote:
      "Glory is a great developer and an amazing professional. I 100% recommend her.",
    name: "Davide Petruzzi",
    org: "OrygoAI",
  },
  {
    quote:
      "She took initiative, she was hugely communicative, and a pleasure to work with.",
    name: "Lucy Heskins",
    org: "Oh Blimey",
  },
  {
    quote:
      "Glory communicated well, completed this project quickly while paying close attention to so many details!",
    name: "Arthur Dick",
    org: "Ad Studio One",
  },
  {
    quote:
      "Glory is a skilled and friendly developer with outstanding communication skills and has delivered some amazing results.",
    name: "Arthur Dick",
    org: "Ad Studio One",
  },
  {
    quote:
      "Glory is a skilled developer and contributed to the success of various projects.",
    name: "Arthur Dick",
    org: "Ad Studio One",
  },
  {
    quote:
      "She has a gift for writing strong copy that empathically understands the needs of users.",
    name: "David Isaacson",
    org: "Sane Finance",
  },
];

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const t = QUOTES[active];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(root.current!.querySelectorAll(".bq-word"), {
        autoAlpha: 0,
        y: 12,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.045,
        scrollTrigger: { trigger: ".bq-q", start: "top 85%" },
      });
    },
    { scope: root, dependencies: [active] }
  );

  const go = (d: number) =>
    setActive((a) => (a + d + QUOTES.length) % QUOTES.length);

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading eyebrow="Kind words" title="What clients say" />
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-8 text-center">
          <div className="h-[48px] font-serif text-[110px] leading-[.6] text-lilac md:h-[70px] md:text-[160px]">
            &ldquo;
          </div>
          <p className="bq-q m-0 font-serif text-[30px] font-medium italic leading-[1.18] md:text-[50px]">
            {t.quote.split(" ").map((w, i) => (
              <span key={i} className="bq-word inline-block">
                {w}
                {" "}
              </span>
            ))}
          </p>
          <div className="flex items-center gap-3 text-left">
            <span className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-full bg-lilac-pale font-serif text-xl font-bold text-plum">
              {t.name[0]}
            </span>
            <div>
              <b className="block text-[15px]">{t.name}</b>
              <span className="text-[13px] text-muted">{t.org}</span>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/[.18] text-lg"
            >
              ←
            </button>
            {QUOTES.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Quote ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === active ? "w-7 bg-plum" : "w-2 bg-lilac"
                }`}
              />
            ))}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/[.18] text-lg"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
