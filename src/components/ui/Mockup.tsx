import Image from "next/image";

// Glory's exported mockups are transparent PNGs that already carry their own
// browser or phone frame, so we never add chrome here — just a soft pastel
// card behind them, and next/image to make the web sizes.
const PASTEL =
  "linear-gradient(140deg,#EEE6FF 0%,#FFF9F2 55%,#FFE6EE 100%)";

export default function Mockup({
  src,
  alt,
  ratio,
  sizes,
  className = "",
  imgClassName = "",
  priority,
  plain,
}: {
  src: string;
  alt: string;
  /** CSS aspect-ratio for the card, e.g. "16 / 10". */
  ratio: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** No pastel card behind — for phones, which sit straight on the page. */
  plain?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden ${
        plain ? "" : "rounded-[20px] shadow-[0_24px_60px_rgba(46,31,71,.08)]"
      } ${className}`}
      style={{
        aspectRatio: ratio,
        backgroundImage: plain ? undefined : PASTEL,
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={90}
        priority={priority}
        className={`object-contain ${imgClassName}`}
      />
    </div>
  );
}

/**
 * A tall full-page export (lead-gen quiz "Biggest wins" is 1920x2226): shown
 * in a frame you can scroll, rather than squashed into a short card.
 */
export function TallMockup({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-y-auto overflow-x-hidden rounded-[20px] shadow-[0_24px_60px_rgba(46,31,71,.08)] ${className}`}
      style={{ backgroundImage: PASTEL }}
    >
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={2226}
        sizes={sizes}
        quality={90}
        className="h-auto w-full"
      />
    </div>
  );
}
