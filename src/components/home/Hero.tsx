"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const WORD = "DEVELOPER";

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      // Load: letters rise in, photo rises out of the arch, button fades up last.
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".dev-letter", { yPercent: 120, duration: 0.9, stagger: 0.045 })
        .from(".hero-photo", { yPercent: 18, autoAlpha: 0, duration: 1 }, "-=0.55")
        .from(".hero-tag", { y: 16, autoAlpha: 0, duration: 0.6 }, "-=0.35")
        .from(".hero-cta", { y: 18, autoAlpha: 0, duration: 0.6 }, "-=0.35");

      // Scroll: photo drifts slightly slower than the text (parallax).
      gsap.to(".hero-parallax", {
        yPercent: 16,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root }
  );

  return (
    <section className="relative overflow-hidden px-5 pt-6 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="relative mt-5 h-[670px] md:mt-6 md:h-[560px]">
          {/* full-stack */}
          <span className="absolute left-0 top-0 font-serif italic text-[28px] md:top-10 md:text-[44px]">
            full-stack
          </span>

          {/* DEVELOPER (letters clipped for the rise-in) */}
          <h1 className="absolute inset-x-0 top-[30px] m-0 overflow-hidden text-center font-serif text-[54px] font-bold leading-none tracking-[-.01em] text-plum md:top-[70px] md:text-[clamp(92px,13vw,170px)]">
            {WORD.split("").map((c, i) => (
              <span key={i} className="dev-letter inline-block">
                {c}
              </span>
            ))}
          </h1>

          {/* photo on the arch */}
          <div
            className="hero-parallax absolute left-1/2 top-[100px] h-[360px] w-[260px] -translate-x-1/2 md:top-auto md:bottom-0 md:h-[500px] md:w-[340px]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 76%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, #000 76%, transparent 100%)",
            }}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[290px] w-[260px] rounded-t-[200px] bg-lilac md:h-[400px] md:w-[340px]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/photos/hero.webp"
              alt="Glory smiling with arms crossed, in a pink shirt"
              fetchPriority="high"
              className="hero-photo absolute bottom-0 left-[20px] h-[360px] w-[220px] object-cover object-top md:left-[25px] md:h-[500px] md:w-[290px]"
            />
          </div>

          {/* tagline */}
          <p className="hero-tag absolute left-0 top-[470px] m-0 max-w-[340px] text-[17px] font-medium leading-[1.5] md:bottom-10 md:top-auto md:max-w-[380px]">
            I build web apps and AI tools for startup founders and agencies.
            Thoughtful design and UX, clean and scalable code, and someone who
            cares about your product.
          </p>

          {/* stack chip + CTA */}
          <div className="hero-cta absolute left-0 top-[540px] flex flex-wrap items-center gap-2.5 md:left-auto md:right-0 md:top-auto md:bottom-10 md:flex-col md:items-end">
            <span className="rounded-full bg-ink px-[18px] py-2.5 text-sm font-bold text-[#FFEBB0]">
              Next.js · React · TypeScript · AI
            </span>
            <a
              href="/contact"
              className="rounded-full bg-pink px-[22px] py-3.5 font-bold text-ink"
            >
              Start a project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
