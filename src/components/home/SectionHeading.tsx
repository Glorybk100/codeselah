import type { ReactNode } from "react";

/** The B-style section header used across the home sections (.hb + .h2s). */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
      <div className="flex flex-col gap-3">
        <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
          {eyebrow}
        </span>
        <h2 data-words className="m-0 font-serif text-[44px] font-bold leading-[1.02] text-ink md:text-[72px]">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">
          {intro}
        </p>
      )}
    </div>
  );
}
