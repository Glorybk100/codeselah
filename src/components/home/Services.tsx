"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";
import SectionHeading from "./SectionHeading";
import Shot from "@/components/ui/Shot";
import Pill from "@/components/ui/Pill";
import { cover, getProject, metaLine } from "@/lib/projects";
import { CASE_STUDIES } from "@/content/case-studies";

const SERVICES = [
  {
    title: "Web apps & MVPs",
    body: "From an idea or a half-built app to something real people can use. Accounts, dashboards, payments and the logic in between.",
    pills: ["Next.js", "Supabase", "TypeScript"],
    example: "real-estate-simulator",
  },
  {
    title: "AI & automation",
    body: "AI that does real work inside your product: reading documents, matching messy data, answering from your own content (RAG), agents and automations that save hours.",
    pills: ["LLMs", "Agents", "RAG"],
    example: "ai-program-importer",
  },
  {
    title: "Dev partner for agencies",
    body: "Your designs, built carefully and on time, under your name. Figma to Next.js or WordPress, with clear updates the whole way.",
    pills: ["Figma", "Next.js", "WordPress"],
    example: "talenttent",
  },
  {
    title: "Calculators & interactive tools",
    body: "Pricing calculators, quizzes and simulators that turn complex rules into something simple to use.",
    pills: ["Logic", "Charts", "UX"],
    example: "saas-pricing-calculator",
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
          intro="Whether you're a founder with an idea or an agency with a full plate."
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
                    {s.pills.join(" · ")}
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
                        <Link
                          href={
                            CASE_STUDIES[s.example] ? `/work/${s.example}` : "/work"
                          }
                          className="flex items-center gap-3.5"
                        >
                          {cover(getProject(s.example)!) ? (
                            <span
                              className="relative h-20 w-[120px] flex-none overflow-hidden rounded-xl"
                              style={{
                                backgroundImage:
                                  "linear-gradient(140deg,#F4EEFF 0%,#FBF3F8 55%,#FFF4E3 100%)",
                              }}
                            >
                              <Image
                                src={cover(getProject(s.example)!)!.src}
                                alt=""
                                fill
                                sizes="120px"
                                quality={90}
                                className="object-cover object-left-top"
                              />
                            </span>
                          ) : (
                            <Shot label="" className="h-20 w-[120px] flex-none rounded-xl" />
                          )}
                          <div>
                            <b className="text-base">
                              {getProject(s.example)?.title}
                            </b>
                            <div className="text-[13px] text-muted">
                              {metaLine(getProject(s.example)!)}
                            </div>
                          </div>
                        </Link>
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
