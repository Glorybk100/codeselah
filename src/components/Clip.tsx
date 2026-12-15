"use client";

// Small looping clip used in blog posts instead of a heavy GIF.
// The gifs Glory picked were 1.4-7 MB each as .gif; as muted mp4 they are 60-160 KB.
// Usage in MDX:  <Clip src="/blog/post1/post1-impressed" alt="Someone looking impressed" />
// (no file extension: the component adds .mp4, with the .webp as the poster/fallback)

import { useReducedMotion } from "@/lib/useReducedMotion";

type ClipProps = {
  src: string;
  alt: string;
  /** max width in px; clips are 480px wide originals */
  width?: number;
};

export default function Clip({ src, alt, width = 360 }: ClipProps) {
  const reduced = useReducedMotion();

  return (
    <figure className="my-10 flex justify-center">
      <video
        className="rounded-2xl"
        style={{ width, maxWidth: "100%" }}
        src={`${src}.mp4`}
        poster={`${src}.webp`}
        aria-label={alt}
        // Reduced motion: don't autoplay. Show the poster frame, and give
        // controls so it can still be played on purpose.
        autoPlay={!reduced}
        loop={!reduced}
        controls={reduced}
        muted
        playsInline
        preload="metadata"
      />
    </figure>
  );
}
