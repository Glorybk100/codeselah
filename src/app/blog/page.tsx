import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import Shot from "@/components/ui/Shot";
import Pill from "@/components/ui/Pill";

export const metadata: Metadata = {
  title: "Notes · Glory",
  description: "On building, AI, startups and tech.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const featuredPortrait =
    !!featured.coverWidth &&
    !!featured.coverHeight &&
    featured.coverHeight > featured.coverWidth;

  return (
    <main>
      {/* Header + featured */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col items-start gap-3.5 md:mb-11 md:flex-row md:items-end md:justify-between md:gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">Blog</span>
              <h1 className="m-0 font-serif text-[52px] font-bold leading-[.95] text-ink md:text-[110px]">Notes</h1>
            </div>
            <p className="m-0 max-w-[400px] text-[17px] leading-[1.6] text-muted">On building, AI, startups and tech.</p>
          </div>

          <Link
            href={`/blog/${featured.slug}`}
            className="grid items-center gap-7 rounded-[24px] border border-ink/[.05] bg-white p-4 shadow-[0_18px_50px_rgba(46,31,71,.07)] transition-transform duration-300 hover:-translate-y-1 md:grid-cols-[1.2fr_1fr] md:gap-10"
          >
            {featured.cover ? (
              featuredPortrait ? (
                // A tall cover photo: crop to a tidy card image.
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px]">
                  <Image
                    src={featured.cover}
                    alt={featured.coverAlt ?? featured.title}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    quality={90}
                    unoptimized
                    priority
                    className="object-cover"
                  />
                </div>
              ) : (
                // Wide cover art: show it whole.
                <Image
                  src={featured.cover}
                  alt={featured.coverAlt ?? featured.title}
                  width={featured.coverWidth ?? 0}
                  height={featured.coverHeight ?? 0}
                  sizes="(min-width: 768px) 640px, 100vw"
                  quality={90}
                  unoptimized
                  priority
                  className="h-auto w-full rounded-[16px]"
                  style={{ width: "100%", height: "auto" }}
                />
              )
            ) : (
              <Shot label="Cover" className="aspect-[16/10] !shadow-none" />
            )}
            <div className="flex flex-col gap-4 md:pr-6">
              <Pill soft>Featured · {featured.tag}</Pill>
              <h2 className="m-0 font-serif text-[34px] font-bold leading-[1.02] md:text-[58px]">
                {featured.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3.5 text-sm text-muted">
                <span>{featured.dateLabel}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* List */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">All posts</span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">Latest</h2>
          </div>
          <div className="flex flex-col">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group grid grid-cols-[1fr_24px] items-center gap-2 border-t border-ink/[.12] py-6 md:grid-cols-[140px_1fr_140px_30px] md:gap-6"
              >
                <span className="hidden text-muted md:block">{p.dateLabel}</span>
                <h4 className="m-0 font-serif text-[26px] font-bold leading-[1.05] md:text-[36px]">{p.title}</h4>
                <span className="hidden md:block">
                  <Pill soft>{p.tag}</Pill>
                </span>
                <span className="justify-self-end transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
