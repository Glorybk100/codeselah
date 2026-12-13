"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * The approved site-wide extras, wired once per page from attributes:
 *   data-magnetic  buttons and pills lean slightly towards the cursor
 *   data-tilt      project cards tilt a little on hover
 *   data-words     headings rise in word by word as they arrive
 *
 * All of it is laptop-only (fine pointer) and off under reduced motion.
 */

const MAG_PULL = 0.3; // fraction of the cursor offset the element follows
const MAG_MAX = 10; // px cap, so it stays a lean and never a jump
const TILT_MAX = 6; // degrees

type XY = { x: (v: number) => void; y: (v: number) => void };

export default function MotionExtras() {
  // Headings rise word by word. Separate from the pointer effects below so it
  // still runs on phones, where there is no hover.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      document.querySelectorAll<HTMLElement>("[data-words]").forEach((el) => {
        // Only plain-text headings: anything with child elements keeps its markup.
        if (el.children.length || !el.textContent?.trim()) return;
        // Already in view on load would flash, so leave those alone.
        if (el.getBoundingClientRect().top < window.innerHeight) return;

        const words = el.textContent.trim().split(/\s+/);
        el.textContent = "";
        words.forEach((w, i) => {
          const span = document.createElement("span");
          span.className = "mx-word";
          span.style.display = "inline-block";
          span.style.willChange = "transform, opacity";
          span.textContent = w;
          el.appendChild(span);
          // The space goes between the spans, never inside one: a trailing
          // space inside an inline-block collapses and the words run together.
          if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
        });

        gsap.from(el.querySelectorAll(".mx-word"), {
          yPercent: 60,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: "top 85%" },
          onComplete: () =>
            el.querySelectorAll<HTMLElement>(".mx-word").forEach((s) => {
              s.style.willChange = "auto";
            }),
        });
      });
    });

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  // Magnetic buttons + card tilt, delegated from the document so content that
  // arrives later (filtered grids, opened menus) is covered without rebinding.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const magnets = new WeakMap<Element, XY>();
    const tilts = new WeakMap<Element, XY>();
    let active: HTMLElement | null = null;
    let mode: "magnet" | "tilt" | null = null;

    const magnetOf = (el: Element) => {
      let s = magnets.get(el);
      if (!s) {
        s = {
          x: gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" }),
          y: gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" }),
        };
        magnets.set(el, s);
      }
      return s;
    };

    const tiltOf = (el: Element) => {
      let s = tilts.get(el);
      if (!s) {
        gsap.set(el, { transformPerspective: 900 });
        s = {
          x: gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" }),
          y: gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" }),
        };
        tilts.set(el, s);
      }
      return s;
    };

    const release = () => {
      if (!active) return;
      const s = mode === "magnet" ? magnetOf(active) : tiltOf(active);
      s.x(0);
      s.y(0);
      active = null;
      mode = null;
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target || typeof target.closest !== "function") return;
      const magnet = target.closest<HTMLElement>("[data-magnetic]");
      const tilt = magnet ? null : target.closest<HTMLElement>("[data-tilt]");
      const next = magnet ?? tilt;
      if (next === active) return;
      release();
      if (!next) return;
      active = next;
      mode = magnet ? "magnet" : "tilt";
    };

    const onMove = (e: PointerEvent) => {
      if (!active) return;
      const r = active.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (mode === "magnet") {
        const s = magnetOf(active);
        s.x(gsap.utils.clamp(-MAG_MAX, MAG_MAX, dx * MAG_PULL));
        s.y(gsap.utils.clamp(-MAG_MAX, MAG_MAX, dy * MAG_PULL));
      } else {
        const s = tiltOf(active);
        s.x(gsap.utils.clamp(-TILT_MAX, TILT_MAX, (dx / (r.width / 2)) * TILT_MAX));
        s.y(gsap.utils.clamp(-TILT_MAX, TILT_MAX, (-dy / (r.height / 2)) * TILT_MAX));
      }
    };

    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", release, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", release);
      release();
    };
  }, []);

  return null;
}
