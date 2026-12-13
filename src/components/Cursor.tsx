"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Mode = "default" | "grow" | "view" | "book";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  // Until the mouse first moves we don't know where it is, so stay hidden
  // rather than parking a dot in the top-left corner.
  const [awake, setAwake] = useState(false);

  // Decide once whether the cursor should exist at all.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const on = fine && !reduced;
    setEnabled(on);
    if (on) document.documentElement.classList.add("has-cursor");
    return () => document.documentElement.classList.remove("has-cursor");
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;

    // The dot sits exactly on the pointer — tweening it only reads as lag.
    // Only the ring trails, and just enough to feel soft.
    const dotX = gsap.quickSetter(dot, "x", "px") as (v: number) => void;
    const dotY = gsap.quickSetter(dot, "y", "px") as (v: number) => void;
    const ringX = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power2.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power2.out" });

    let first = true;
    const move = (e: MouseEvent) => {
      if (first) {
        // Jump straight to where the pointer actually is, then fade in.
        first = false;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        setAwake(true);
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const el = (e.target as HTMLElement)?.closest<HTMLElement>(
        "[data-cursor], a, button"
      );
      const next = el?.dataset.cursor as Mode | undefined;
      if (next === "view" || next === "book") setMode(next);
      else if (el) setMode("grow");
      else setMode("default");
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled]);

  if (!enabled) return null;

  const labelled = mode === "view" || mode === "book";

  return (
    <>
      {/* inner dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-plum"
        style={{ opacity: !awake || labelled ? 0 : 1, transition: "opacity .2s" }}
      />
      {/* trailing ring / label */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        style={{
          width: labelled ? 56 : mode === "grow" ? 48 : 34,
          height: labelled ? 56 : mode === "grow" ? 48 : 34,
          background: labelled ? "var(--color-plum)" : "transparent",
          border: labelled ? "none" : "1.5px solid var(--color-lilac)",
          color: "var(--color-paper)",
          fontSize: 12,
          fontWeight: 700,
          opacity: awake ? 1 : 0,
          transition:
            "width .25s ease, height .25s ease, background .2s ease, border-color .2s ease, opacity .2s ease",
          marginLeft: 0,
          marginTop: 0,
        }}
      >
        {mode === "view" && "View"}
        {mode === "book" && "📖"}
      </div>
    </>
  );
}
