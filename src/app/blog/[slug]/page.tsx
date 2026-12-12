import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { POSTS, getPost } from "@/lib/posts";
import Shot from "@/components/ui/Shot";
import Pill from "@/components/ui/Pill";
import PostBody from "@/components/blog/PostBody";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export const metadata: Metadata = {
  title: "Notes · Glory",
  description: "A note on building, AI and freelancing.",
};

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // The param-dependent article is wrapped in Suspense so the route keeps an
  // instant static shell under cacheComponents while the content streams.
  return (
    <main>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <Article params={params} />
      </Suspense>
    </main>
  );
}

async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug) ?? POSTS[0];
  const more = POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Header (centred) */}
      <section className="px-5 pb-[60px] pt-5 md:px-10 md:pb-[88px] md:pt-7">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-7 text-center">
          <Pill soft>{post.tag}</Pill>
          <h1 className="m-0 max-w-[980px] font-serif text-[44px] font-bold leading-none md:text-[88px]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3.5 text-sm text-muted">
            <span>Glory</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>
          <Shot label="Cover" className="aspect-[16/7] w-full" />
        </div>
      </section>

      {/* Body */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <PostBody />
        </div>
      </section>

      {/* More notes */}
      <section className="px-5 py-[60px] md:px-10 md:py-[88px]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-7 flex flex-col gap-3 md:mb-11">
            <span className="text-[13px] font-bold uppercase tracking-[.14em] text-plum">
              Keep reading
            </span>
            <h2 className="m-0 font-serif text-[44px] font-bold leading-[1.02] md:text-[72px]">
              More notes
            </h2>
          </div>
          <div className="flex flex-col">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group grid grid-cols-[1fr_24px] items-center gap-2 border-t border-ink/[.12] py-6 md:grid-cols-[140px_1fr_140px_30px] md:gap-6"
              >
                <span className="hidden text-muted md:block">{p.date}</span>
                <h4 className="m-0 font-serif text-[26px] font-bold leading-[1.05] md:text-[36px]">
                  {p.title}
                </h4>
                <span className="hidden md:block">
                  <Pill soft>{p.tag}</Pill>
                </span>
                <span className="justify-self-end transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
