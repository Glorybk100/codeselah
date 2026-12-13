"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // the block widens from a card to full width as you scroll in
      gsap.fromTo(
        ".cta-block",
        { scaleX: 0.84 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 85%",
            end: "top 45%",
            scrub: true,
          },
        }
      );
    },
    { scope: root }
  );

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <div
          className="cta-block relative flex origin-center flex-col items-start gap-6 overflow-hidden rounded-[26px] bg-ink px-6 py-[52px] text-paper md:gap-[26px] md:rounded-[36px] md:px-[72px] md:py-24"
          style={{
            backgroundImage:
              "radial-gradient(circle at 88% 12%,rgba(217,204,255,.35),transparent 28%),radial-gradient(circle at 96% 70%,rgba(255,182,208,.28),transparent 26%),radial-gradient(circle at 6% 100%,rgba(255,233,168,.18),transparent 24%)",
          }}
        >
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-lilac">
            Next step
          </span>
          <h2 className="m-0 font-serif text-[54px] font-bold leading-[.95] text-paper md:text-[110px]">
            Ready when
            <br />
            <em className="font-medium not-italic text-lilac [font-style:italic]">
              you are.
            </em>
          </h2>
          <p className="m-0 max-w-[520px] text-[18px] leading-[1.65] text-paper/80">
            Tell me about your idea, your app or your client&apos;s project.
            I&apos;ll reply within a day with honest thoughts and a clear next
            step.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="primary">
              Start a project →
            </Button>
            <Button href="mailto:glory@codeselah.com" variant="onDark">
              glory@codeselah.com
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
