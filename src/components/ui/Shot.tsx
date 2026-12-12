import type { CSSProperties, ReactNode } from "react";

/** The browser-chrome screenshot placeholder (.shot) used across pages. */
export default function Shot({
  label = "Screenshot",
  className = "",
  style,
  children,
  ...rest
}: {
  label?: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-[20px] text-[14px] text-[#8A7FA0] shadow-[0_24px_60px_rgba(46,31,71,.08)] ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(140deg,#EEE6FF 0%,#FFF9F2 55%,#FFE6EE 100%)",
        ...style,
      }}
      {...rest}
    >
      <span className="absolute inset-x-0 top-0 h-[30px] border-b border-ink/[.06] bg-white/75" />
      <span
        className="absolute left-[14px] top-[11px] h-2 w-2 rounded-full bg-[#FFB6CF]"
        style={{ boxShadow: "14px 0 0 #D9CCFF, 28px 0 0 #FFE9A8" }}
      />
      {children ?? label}
    </div>
  );
}
