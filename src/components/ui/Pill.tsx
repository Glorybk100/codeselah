import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** lilac-pale fill (used for active/soft states) */
  soft?: boolean;
  className?: string;
};

export default function Pill({ children, soft = false, className = "" }: Props) {
  return (
    <span
      data-magnetic
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium ${
        soft
          ? "bg-lilac-pale"
          : "border border-ink/10 bg-white"
      } ${className}`.trim()}
    >
      {children}
    </span>
  );
}
