// Server-only: reads the blog MDX files in content/blog with their frontmatter.
// (Imported only by server components / route handlers.)
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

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
  featured?: boolean;
};

export type Post = PostMeta & { content: string };

const label = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric" });

function read(slug: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const date = new Date(data.date).toISOString();
  return {
    slug,
    title: data.title,
    date,
    dateLabel: label(date),
    tag: data.tag,
    readTime: data.readTime,
    excerpt: data.excerpt ?? "",
    cover: data.cover,
    featured: data.featured ?? false,
    content,
  };
}

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => read(f.replace(/\.mdx$/, "")))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPost(slug: string): Post | undefined {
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
