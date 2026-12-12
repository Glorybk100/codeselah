"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";
import Shot from "@/components/ui/Shot";
import Pill from "@/components/ui/Pill";

const SERVICES = [
  {
    title: "Web apps",
    count: "For founders & teams",
    body: "Dashboards, portals and SaaS products, built properly from login to launch. I handle the whole thing: database, logins, payments, admin screens, and the parts users actually touch.",
    pills: ["Next.js", "React", "Supabase"],
    example: { name: "Real Estate Simulator", meta: "Next.js + Supabase · full build" },
  },
  {
    title: "AI tools & agents",
    count: "LLMs · RAG · Python",
    body: "[Short description of the AI tools and agents I build — vision, RAG pipelines and automations that do real work.]",
    pills: ["LLMs", "RAG", "Python"],
    example: { name: "[Project]", meta: "[Stack · scope]" },
  },
  {
    title: "Calculators & tools",
    count: "TypeScript · Logic · UX",
    body: "[Short description of the interactive calculators and tools I build, with careful logic and clear UX.]",
    pills: ["TypeScript", "Logic", "UX"],
    example: { name: "[Project]", meta: "[Stack · scope]" },
  },
  {
    title: "Websites",
    count: "Design · WordPress · Tailwind",
    body: "[Short description of the marketing sites and WordPress builds I design and ship.]",
    pills: ["Design", "WordPress", "Tailwind"],
    example: { name: "[Project]", meta: "[Stack · scope]" },
  },
];

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // divider lines draw left to right as they arrive
      gsap.from(root.current!.querySelectorAll(".acc-line"), {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: ".acc", start: "top 80%" },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="px-5 py-[60px] md:px-10 md:py-[88px]">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="Services"
          title="How I can help"
          intro="From first sketch to launch, I design and build the whole thing."
        />
        <div className="acc">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <div key={s.title} className="relative px-2 py-7">
                <span className="acc-line absolute inset-x-0 top-0 block h-px bg-ink/[.14]" />
                {i === SERVICES.length - 1 && (
                  <span className="acc-line absolute inset-x-0 bottom-0 block h-px bg-ink/[.14]" />
                )}
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <h3 className="m-0 font-serif text-[30px] font-bold leading-none md:text-[52px]">
                    {s.title}
                  </h3>
                  <span className="ml-auto mr-5 hidden text-sm font-medium text-muted md:block">
                    {s.count}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 flex-none items-center justify-center rounded-full border text-lg md:h-12 md:w-12 md:text-[22px] ${
                      isOpen
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/[.18]"
                    }`}
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                <div
                  className="grid transition-all duration-500 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="mt-6 grid items-start gap-5 md:grid-cols-[1.2fr_1fr] md:gap-12">
                      <div className="flex flex-col gap-[18px]">
                        <p className="m-0 text-[18px] leading-[1.65]">{s.body}</p>
                        <div className="flex flex-wrap gap-2">
                          {s.pills.map((p) => (
                            <Pill key={p}>{p}</Pill>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2.5">
                        <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
                          Recent example
                        </span>
                        <a href="#" className="flex items-center gap-3.5">
                          <Shot label="" className="h-20 w-[120px] rounded-xl" />
                          <div>
                            <b className="text-base">{s.example.name}</b>
                            <div className="text-[13px] text-muted">
                              {s.example.meta}
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
