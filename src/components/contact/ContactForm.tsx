"use client";

import { useState } from "react";

const NEEDS = ["Web app", "AI tool", "Calculator", "Website"];
const EMAIL = "hello@codeselah.com";

const field =
  "rounded-[14px] border border-ink/[.14] bg-white px-[18px] py-4 text-[15px] outline-none transition-shadow placeholder:text-[#9A90AA] focus:border-lilac-num focus:shadow-[0_0_0_3px_rgba(217,204,255,.6)]";
const label = "text-[13px] font-bold tracking-[.06em]";

export default function ContactForm() {
  const [need, setNeed] = useState("Web app");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="w-full max-w-[720px] rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)] md:p-10">
        {/* UI only for now — wiring to the Resend route handler comes next */}
        <form className="flex flex-col gap-[18px]" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className={label} htmlFor="name">NAME</label>
              <input id="name" name="name" className={field} placeholder="Your name" />
            </div>
            <div className="flex flex-col gap-2">
              <label className={label} htmlFor="email">EMAIL</label>
              <input id="email" name="email" type="email" className={field} placeholder="you@company.com" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className={label}>WHAT DO YOU NEED?</span>
            <div className="flex flex-wrap gap-2.5">
              {NEEDS.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNeed(n)}
                  className={`rounded-full border px-[18px] py-[11px] text-[15px] transition-colors ${
                    need === n
                      ? "border-lilac-num bg-lilac-pale font-medium"
                      : "border-ink/[.14] bg-white"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className={label} htmlFor="message">TELL ME MORE</label>
            <textarea
              id="message"
              name="message"
              className={`${field} h-[110px] resize-none`}
              placeholder="A few lines about your project…"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 self-start rounded-full bg-pink px-6 py-3.5 text-[15px] font-bold text-ink"
          >
            Send message →
          </button>
        </form>
      </div>

      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex items-center gap-3">
          <a href={`mailto:${EMAIL}`} className="border-b-[1.5px] border-lilac pb-0.5 text-[15px] font-bold">
            or email {EMAIL}
          </a>
          <button
            type="button"
            onClick={copy}
            className="rounded-full border border-ink/[.14] bg-white px-3 py-1 text-[13px] font-medium"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <span className="text-[13px] text-muted">
          Based in GMT+2, overlapping UK and EU working hours.
        </span>
      </div>
    </div>
  );
}
