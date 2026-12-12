// Placeholder blog data. Replaced by an MDX reader (content/blog/*.mdx) later.
export type Post = {
  slug: string;
  title: string;
  date: string;
  tag: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
};

export const POSTS: Post[] = [
  {
    slug: "ai-importer-messy-data",
    title: "What building an AI importer taught me about messy data",
    date: "Dec 2026",
    tag: "AI",
    readTime: "6 min read",
    excerpt:
      "Coaches send training plans in every shape you can imagine. Here's how I taught software to read them.",
    featured: true,
  },
  {
    slug: "scope-a-web-app-in-one-call",
    title: "How I scope a web app in one call",
    date: "Nov 2026",
    tag: "Process",
    readTime: "4 min read",
    excerpt: "The questions I ask to turn a vague idea into a clear plan.",
  },
  {
    slug: "pricing-calculator-logic",
    title: "Pricing calculators: the logic behind a good quote",
    date: "Oct 2026",
    tag: "Build",
    readTime: "5 min read",
    excerpt: "Turning a few questions into a clear, accurate number.",
  },
  {
    slug: "nextjs-supabase-starter",
    title: "Next.js + Supabase: my starter setup",
    date: "Sep 2026",
    tag: "Code",
    readTime: "7 min read",
    excerpt: "The stack I reach for when I want to move fast without regret.",
  },
];

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
