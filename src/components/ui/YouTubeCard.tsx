"use client";

import { useState } from "react";

type Props = {
  /** The YouTube video id. */
  id: string;
  title: string;
  /** Who made the choreography — shown under the title. */
  credit?: string;
  /** Vertical Shorts get a 9:16 card instead of 16:9. */
  vertical?: boolean;
};

// A "lite" YouTube card: until it's clicked this is just a thumbnail and a
// button, so no player script loads and YouTube sets no cookies. The iframe
// uses youtube-nocookie and only appears after the click.
export default function YouTubeCard({ id, title, credit, vertical }: Props) {
  const [playing, setPlaying] = useState(false);
  const ratio = vertical ? "9 / 16" : "16 / 9";

  return (
    <figure className={`m-0 flex flex-col gap-3 ${vertical ? "max-w-[250px]" : ""}`}>
      <div
        className="relative overflow-hidden rounded-[20px] bg-lilac-pale shadow-[0_18px_40px_rgba(46,31,71,.12)]"
        style={{ aspectRatio: ratio }}
      >
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full border-0"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
            className="group absolute inset-0 block h-full w-full cursor-pointer"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-ink/10 transition-colors group-hover:bg-ink/0" />
            <span className="absolute left-1/2 top-1/2 inline-flex h-[62px] w-[62px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 pl-1 text-xl text-plum shadow-[0_10px_30px_rgba(46,31,71,.25)] transition-transform duration-300 ease-out group-hover:scale-110">
              ▶
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex flex-col gap-0.5">
        <b className="font-serif text-[22px] italic leading-tight">{title}</b>
        {credit && <span className="text-[13px] text-muted">{credit}</span>}
      </figcaption>
    </figure>
  );
}
