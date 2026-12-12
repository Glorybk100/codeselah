"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { id: "intro", label: "Intro" },
  { id: "read-like-person", label: "Read it like a person" },
  { id: "good-enough", label: "Good enough" },
  { id: "what-id-change", label: "What I'd change" },
];

export default function PostBody() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("intro");
  const bodyRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    bodyRef.current?.querySelectorAll("[data-section]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* reading progress bar */}
      <div className="fixed inset-x-0 top-0 z-40 h-1 bg-lilac-pale">
        <div
          className="h-full origin-left bg-lilac-num"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-[220px_1fr] md:gap-16">
        {/* sticky contents */}
        <nav className="sticky top-24 hidden h-fit flex-col gap-3 border-l border-lilac pl-[18px] text-sm md:flex">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={
                active === s.id
                  ? "-ml-5 border-l-[3px] border-plum pl-[17px] font-bold text-plum"
                  : "text-muted"
              }
            >
              {s.label}
            </a>
          ))}
        </nav>

        {/* prose */}
        <div ref={bodyRef} className="prose-body max-w-[680px] text-[16.5px] leading-[1.8] md:text-[19px]">
          <div id="intro" data-section>
            <p className="mb-6">
              Coaches send training plans in every shape you can imagine. Some are
              tidy spreadsheets. Most are PDFs exported from somewhere, with tables
              split across pages.
            </p>
          </div>

          <div id="read-like-person" data-section>
            <h3 className="mb-3.5 mt-10 font-serif text-[40px] font-bold leading-[1.05]">
              Read it like a person would
            </h3>
            <p className="mb-6">
              Instead of parsing text, the importer turns each page into an image
              and lets AI vision read it, the way a coach would.
            </p>
            <blockquote className="my-8 border-l-[3px] border-lilac pl-7 font-serif text-2xl italic leading-[1.3] md:text-[32px]">
              The trick wasn&apos;t the AI. It was deciding what &ldquo;good
              enough&rdquo; looks like.
            </blockquote>
          </div>

          <div id="good-enough" data-section>
            <h3 className="mb-3.5 mt-10 font-serif text-[40px] font-bold leading-[1.05]">
              Good enough
            </h3>
            <pre className="my-6 overflow-x-auto whitespace-pre-wrap rounded-2xl bg-ink p-[22px] text-sm leading-[1.6] text-lilac-pale">
{`const pages = await pdfToImages(file)
const program = await readPages(pages)`}
            </pre>
            <p className="mb-6">[More post text…]</p>
          </div>

          <div id="what-id-change" data-section>
            <h3 className="mb-3.5 mt-10 font-serif text-[40px] font-bold leading-[1.05]">
              What I&apos;d change
            </h3>
            <p className="mb-6">[More post text…]</p>
          </div>
        </div>
      </div>
    </>
  );
}
