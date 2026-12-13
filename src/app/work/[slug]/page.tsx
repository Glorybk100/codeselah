import type { Metadata } from "next";
import CaseStudy from "@/components/work/CaseStudy";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Case study · Glory",
  description: "How this project was designed and built.",
};

// Known project slugs — prerendered at build so the global nav's usePathname()
// resolves during prerender (no Suspense boundary needed). Keep in sync with
// the Work grid.
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Template, one per project. Only the AI Program Importer has approved
// case-study copy so far; the rest render the same template with their own
// hero, and the body sections stay as placeholders until Glory writes them.
export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudy slug={slug} />;
}
