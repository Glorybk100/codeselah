import type { ComponentProps } from "react";
import Image from "next/image";
import Clip from "@/components/Clip";

// Styling for MDX output, matching the design's prose.
export const mdxComponents = {
  // The looping clips (muted mp4 + animated webp poster).
  Clip,
  // In-body graphics are 2400px-wide transparent PNGs. They sit straight on the
  // paper background — no card, no panel, no border — so the page's glows show
  // through the alpha. Served unoptimized so nothing is recompressed and the
  // alpha channel is never flattened to JPEG.
  img: ({ src, alt }: ComponentProps<"img">) => (
    <Image
      src={typeof src === "string" ? src : ""}
      alt={alt ?? ""}
      width={0}
      height={0}
      sizes="(min-width: 768px) 680px, 100vw"
      quality={90}
      unoptimized
      className="my-10 h-auto w-full"
      style={{ width: "100%", height: "auto" }}
    />
  ),
  h2: (p: ComponentProps<"h2">) => (
    <h2
      className="mb-3.5 mt-10 scroll-mt-24 font-serif text-[40px] font-bold leading-[1.05]"
      {...p}
    />
  ),
  h3: (p: ComponentProps<"h3">) => (
    <h3
      className="mb-3 mt-8 scroll-mt-24 font-serif text-[30px] font-bold leading-[1.1]"
      {...p}
    />
  ),
  p: (p: ComponentProps<"p">) => <p className="mb-6" {...p} />,
  ul: (p: ComponentProps<"ul">) => (
    <ul className="mb-6 list-disc pl-6" {...p} />
  ),
  li: (p: ComponentProps<"li">) => <li className="mb-2" {...p} />,
  a: (p: ComponentProps<"a">) => (
    <a className="border-b-[1.5px] border-lilac font-medium" {...p} />
  ),
  blockquote: (p: ComponentProps<"blockquote">) => (
    <blockquote
      className="my-8 border-l-[3px] border-lilac pl-7 font-serif text-2xl italic leading-[1.3] md:text-[32px]"
      {...p}
    />
  ),
  pre: (p: ComponentProps<"pre">) => (
    <pre
      className="my-6 overflow-x-auto rounded-2xl bg-ink p-[22px] text-sm leading-[1.6] text-lilac-pale"
      {...p}
    />
  ),
  code: (p: ComponentProps<"code">) => {
    // inline code (block code is wrapped in <pre> above)
    const isInline = typeof p.children === "string";
    return isInline ? (
      <code
        className="rounded-md bg-lilac-pale px-1.5 py-0.5 text-[.9em] text-plum"
        {...p}
      />
    ) : (
      <code {...p} />
    );
  },
};
