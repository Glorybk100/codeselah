import type { ReactNode } from "react";

type Props = {
  /** uppercase plum eyebrow (page tops) */
  eyebrow?: string;
  title: ReactNode;
  /** short muted line beside the title (laptop) / below it (phone) */
  intro?: ReactNode;
  /** Contact, 404 and the blog post title are centred */
  centered?: boolean;
};

export default function PageHeader({ eyebrow, title, intro, centered = false }: Props) {
  if (centered) {
    return (
      <div className="mx-auto flex max-w-[760px] flex-col items-center gap-4 text-center">
        {eyebrow && (
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-[52px] font-bold leading-[.95] text-ink md:text-[110px]">
          {title}
        </h1>
        {intro && (
          <p className="max-w-[460px] text-[17px] leading-[1.6] text-muted">{intro}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
      <div className="flex flex-col gap-3">
        {eyebrow && (
          <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
            {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-[52px] font-bold leading-[.95] text-ink md:text-[110px]">
          {title}
        </h1>
      </div>
      {intro && (
        <p className="max-w-[400px] text-[17px] leading-[1.6] text-muted">{intro}</p>
      )}
    </div>
  );
}
