"use client";

import { useState } from "react";

const NEEDS = [
  "Web app",
  "AI & automation",
  "Agency partner",
  "Calculator or tool",
  "Something else",
];
const EMAIL = "glory@codeselah.com";

const field =
  "rounded-[14px] border border-ink/[.14] bg-white px-[18px] py-4 text-[15px] outline-none transition-shadow placeholder:text-[#9A90AA] focus:border-lilac-num focus:shadow-[0_0_0_3px_rgba(217,204,255,.6)]";
const label = "text-[13px] font-bold tracking-[.06em]";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [need, setNeed] = useState("Web app");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    // Keep a reference to the form: after the await, React has nulled out
    // e.currentTarget, so reading it later (e.g. .reset()) would throw.
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          need,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error ?? "Something went wrong.");
      }
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="w-full max-w-[720px] rounded-[24px] border border-ink/[.05] bg-white p-7 shadow-[0_18px_50px_rgba(46,31,71,.07)] md:p-10">
        <form className="flex flex-col gap-[18px]" onSubmit={submit}>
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
              placeholder="A few lines about your project, your timeline, and anything I should know."
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 self-start rounded-full bg-pink px-6 py-3.5 text-[15px] font-bold text-ink disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
            {status === "sent" && (
              <span className="text-[15px] font-medium" role="status">
                Thank you! Your message is in. I&apos;ll reply within a day.
              </span>
            )}
            {status === "error" && (
              <span className="text-[13px] text-pink" role="alert">
                {errorMsg}
              </span>
            )}
          </div>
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
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <span className="text-[13px] text-muted">
          Based in GMT+2, overlapping UK and EU working hours.
        </span>
      </div>
    </div>
  );
}
