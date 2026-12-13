import Image from "next/image";
import { DANCE_PHONES } from "@/lib/projects";

const LABELS = ["Dance", "History", "Lap"];

// Dance & activity tracking has no cover exports, so its card and hero are
// the three front-on phones side by side on a pastel card.
export default function DancePhones({
  ratio,
  className = "",
  sizes = "(min-width: 768px) 190px, 28vw",
}: {
  ratio: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div
      className={`relative flex items-end justify-center gap-3 overflow-hidden rounded-[20px] px-5 pt-6 shadow-[0_24px_60px_rgba(46,31,71,.08)] md:gap-5 ${className}`}
      style={{
        aspectRatio: ratio,
        backgroundImage:
          "linear-gradient(140deg,#EEE6FF 0%,#FFF9F2 55%,#FFE6EE 100%)",
      }}
    >
      {DANCE_PHONES.map((src, i) => (
        <div key={src} className="relative h-[88%] flex-1">
          <Image
            src={src}
            alt={`Dance & activity tracking — ${LABELS[i]} screen`}
            fill
            sizes={sizes}
            quality={90}
            className="object-contain object-bottom"
          />
        </div>
      ))}
    </div>
  );
}
