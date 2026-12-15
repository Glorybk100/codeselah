// Server-only: reads the blog MDX files in content/blog with their frontmatter.
// (Imported only by server components / route handlers.)
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { getPublicImageSize } from "./imageSize";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO
  dateLabel: string; // e.g. "Dec 2026"
  tag: string;
  readTime: string;
  excerpt: string;
  cover?: string;
  coverAlt?: string;
  coverWidth?: number;
  coverHeight?: number;
  featured?: boolean;
};

export type Post = PostMeta & { content: string };

const label = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

function read(slug: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const date = new Date(data.date).toISOString();
  // Posts may carry either the older `tag`/`readTime` fields or the newer
  // `tags`/`readingTime` ones. Map both onto the single fields the UI uses,
  // rather than touching the frontmatter in the posts.
  const tag = data.tag ?? (Array.isArray(data.tags) ? data.tags[0] : data.tags);
  const readTime = data.readTime ?? data.readingTime;
  const coverSize = data.cover ? getPublicImageSize(data.cover) : undefined;
  return {
    slug,
    title: data.title,
    date,
    dateLabel: label(date),
    tag,
    readTime,
    excerpt: data.excerpt ?? "",
    cover: data.cover,
    coverAlt: data.coverAlt,
    coverWidth: coverSize?.width,
    coverHeight: coverSize?.height,
    featured: data.featured ?? false,
    content,
  };
}

// These three read the filesystem. Under `cacheComponents`, uncached I/O at
// render time forces the route to render dynamically, which breaks next/image
// during prerender. Marking them `"use cache"` lets the blog routes prerender
// statically, the way the rest of the site does.
export async function getAllPosts(): Promise<Post[]> {
  "use cache";
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => read(f.replace(/\.mdx$/, "")))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostSlugs(): Promise<string[]> {
  "use cache";
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  try {
    return read(slug);
  } catch {
    return undefined;
  }
}

/** Pull ## / ### headings out of raw MDX for the table of contents. */
export function getHeadings(content: string) {
  const slugify = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
  return content
    .split("\n")
    .filter((l) => /^#{2,3}\s/.test(l))
    .map((l) => {
      const label = l.replace(/^#{2,3}\s/, "").trim();
      return { id: slugify(label), label };
    });
}
