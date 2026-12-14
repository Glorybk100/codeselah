"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import type { Cover } from "@/lib/projects";

// Version A, "One big screen" (design/pages/covers-a-*.html): one real screen
// per card, big enough to read, bleeding off the card's right and bottom edges.
const PANEL = "linear-gradient(140deg,#F4EEFF 0%,#FBF3F8 55%,#FFF4E3 100%)";
const PANEL_PINK = "linear-gradient(140deg,#FFF0F5 0%,#F6F0FF 60%,#EEF0FF 100%)";

export default function ProjectCover({
  cover,
  alt,
  ratio = "4 / 3",
  sizes,
  pink,
  className = "",
  priority,
}: {
  cover: Cover;
  alt: string;
  /** 4/3 on the Work grid, 16/10 on Home. */
  ratio?: string;
  sizes: string;
  /** Cards alternate between the lilac and the pink panel. */
  pink?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Laptop only, and never under reduced motion.
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!fine || reduced) return;

      const el = root.current!;
      const screen = el.querySelector<HTMLElement>(".cover-screen");
      if (!screen) return;

      // The screen slides up-left on hover. No tilt.
      const to = (x: number, y: number) =>
        gsap.to(screen, { x, y, duration: 0.6, ease: "power3.out", overwrite: "auto" });

      const on = () => to(-10, -8);
      const off = () => to(0, 0);
      el.addEventListener("pointerenter", on);
      el.addEventListener("pointerleave", off);
      el.addEventListener("focusin", on);
      el.addEventListener("focusout", off);
      return () => {
        el.removeEventListener("pointerenter", on);
        el.removeEventListener("pointerleave", off);
        el.removeEventListener("focusin", on);
        el.removeEventListener("focusout", off);
      };
    },
    { scope: root }
  );

  // Web screens sit off the right/bottom corner; phone screens are centred and
  // taller than the card, so they run off the bottom instead.
  const place: React.CSSProperties = cover.phone
    ? {
        left: "50%",
        top: "9%",
        height: "115%",
        transform: "translateX(-50%)",
        aspectRatio: `${cover.w} / ${cover.h}`,
      }
    : {
        left: "9%",
        top: "13%",
        width: "112%",
        aspectRatio: `${cover.w} / ${cover.h}`,
      };

  return (
    <div
      ref={root}
      className={`relative overflow-hidden rounded-[22px] ${className}`}
      style={{ aspectRatio: ratio, backgroundImage: pink ? PANEL_PINK : PANEL }}
    >
      {/* The wrapper carries the placement; GSAP moves it on hover, so the
          percentage offsets above stay untouched. */}
      <div className="cover-screen absolute" style={place}>
        <Image
          src={cover.src}
          alt={alt}
          fill
          sizes={sizes}
          quality={90}
          priority={priority}
          className="object-contain object-left-top"
          style={{ filter: "drop-shadow(0 18px 34px rgba(46,31,71,.16))" }}
        />
      </div>
    </div>
  );
}
