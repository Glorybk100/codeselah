import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "onDark" | "link";

const styles: Record<Variant, string> = {
  // Pink — ONLY the main "Start a project" button
  primary:
    "inline-flex items-center gap-2 rounded-full bg-pink px-6 py-3.5 text-[15px] font-bold text-ink",
  // White bordered secondary
  ghost:
    "inline-flex items-center gap-2 rounded-full border border-ink/[.14] bg-white px-[22px] py-[13px] text-[15px] font-medium",
  // Outline on the dark plum/ink block
  onDark:
    "inline-flex items-center gap-2 rounded-full border border-paper/35 px-[22px] py-[13px] text-[15px] text-paper",
  // Text link with the lilac underline
  link:
    "inline-flex items-center gap-1 self-start border-b-[1.5px] border-lilac pb-0.5 text-[15px] font-bold",
};

type Props = {
  variant?: Variant;
  href?: string;
  children: ReactNode;
  className?: string;
} & Omit<ComponentProps<"button">, "ref">;

export default function Button({
  variant = "primary",
  href,
  children,
  className = "",
  ...rest
}: Props) {
  const cls = `${styles[variant]} ${className}`.trim();
  // Buttons lean slightly towards the cursor (see MotionExtras). Text links
  // stay put — a leaning line of text reads as a glitch.
  const magnetic = variant !== "link" ? true : undefined;
  if (href) {
    return (
      <Link href={href} className={cls} data-magnetic={magnetic}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} data-magnetic={magnetic} {...rest}>
      {children}
    </button>
  );
}
