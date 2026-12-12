"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** animate direct children with this stagger instead of the wrapper itself */
  stagger?: number;
  /** slide direction */
  from?: "up" | "left" | "right";
  distance?: number;
  delay?: number;
  start?: string;
};

/** Generic calm reveal: content slides + fades in once on scroll. No-ops under reduced motion. */
export default function Reveal({
  children,
  className,
  as,
  stagger,
  from = "up",
  distance = 26,
  delay = 0,
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "div") as ElementType;

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const el = ref.current!;
      const targets = stagger ? (el.children as unknown as Element[]) : el;
      const vars: gsap.TweenVars = {
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        delay,
        stagger: stagger ?? 0,
        scrollTrigger: { trigger: el, start },
      };
      if (from === "up") vars.y = distance;
      if (from === "left") vars.x = -distance;
      if (from === "right") vars.x = distance;
      gsap.from(targets, vars);
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
