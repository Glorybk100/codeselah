import type { Metadata } from "next";
import CaseStudy from "@/components/work/CaseStudy";
import { notFound } from "next/navigation";
import { CASE_STUDIES } from "@/content/case-studies";
import { getProject } from "@/lib/projects";

// A case study is live only if its project is live (not archived).
const isLive = (slug: string) => !!CASE_STUDIES[slug] && !!getProject(slug);

// Each page gets its own title and description from the approved copy,
// instead of all eight sharing one.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = CASE_STUDIES[slug];
  if (!cs) return { title: "Case study · Glory" };
  return { title: `${cs.title} · Glory`, description: cs.line };
}

// Known project slugs — prerendered at build so the global nav's usePathname()
// resolves during prerender (no Suspense boundary needed). Keep in sync with
// the Work grid.
export function generateStaticParams() {
  return Object.keys(CASE_STUDIES)
    .filter(isLive)
    .map((slug) => ({ slug }));
}

// One template, filled from copy/case-studies.md via @/content/case-studies.
export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // Only the 8 projects with approved copy have a page. An unknown slug, or
  // one of the three without a case study, must 404 rather than render a shell.
  if (!isLive(slug)) notFound();
  return <CaseStudy slug={slug} />;
}
