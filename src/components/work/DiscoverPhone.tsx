"use client";

import Image from "next/image";
import { DISCOVER_VIDEO } from "@/lib/projects";
import { useReducedMotion } from "@/lib/useReducedMotion";

// The Discover scroll capture, inside the phone frame that's baked into the
// export. With reduced motion we show the first still instead of the video.
export default function DiscoverPhone({
  className = "",
  sizes = "(min-width: 768px) 140px, 90px",
}: {
  className?: string;
  sizes?: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={`relative ${className}`}>
        <Image
          src={DISCOVER_VIDEO.poster}
          alt="Discover on a phone"
          fill
          sizes={sizes}
          quality={90}
          className="object-contain"
        />
      </div>
    );
  }

  return (
    <video
      className={`h-full w-full object-contain ${className}`}
      autoPlay
      muted
      loop
      playsInline
      poster={DISCOVER_VIDEO.poster}
      aria-label="Discover on a phone, scrolling"
    >
      {/* WebM keeps the transparent corners; the MP4 is the Safari fallback. */}
      <source src={DISCOVER_VIDEO.webm} type="video/webm" />
      <source src={DISCOVER_VIDEO.mp4} type="video/mp4" />
    </video>
  );
}
