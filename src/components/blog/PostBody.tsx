"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Heading = { id: string; label: string };

export default function PostBody({
  headings,
  children,
}: {
  headings: Heading[];
  children: ReactNode;
}) {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(headings[0]?.id ?? "");

  // reading progress
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-spy on the rendered headings
  useEffect(() => {
    if (!headings.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [headings]);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-40 h-1 bg-lilac-pale">
        <div
          className="h-full origin-left bg-lilac-num"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-16">
        {headings.length > 0 && (
          <nav className="sticky top-24 hidden h-fit flex-col gap-3 border-l border-lilac pl-[18px] text-sm md:flex">
            {headings.map((h) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className={
                  active === h.id
                    ? "-ml-5 border-l-[3px] border-plum pl-[17px] font-bold text-plum"
                    : "text-muted"
                }
              >
                {h.label}
              </a>
            ))}
          </nav>
        )}

        <div className="max-w-[680px] text-[16.5px] leading-[1.8] md:text-[19px]">
          {children}
        </div>
      </div>
    </>
  );
}
