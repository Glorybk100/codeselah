import type { Metadata } from "next";
import CaseStudy from "@/components/work/CaseStudy";

export const metadata: Metadata = {
  title: "Case study · Glory",
  description: "How this project was designed and built.",
};

// Known project slugs — prerendered at build so the global nav's usePathname()
// resolves during prerender (no Suspense boundary needed). Keep in sync with
// the Work grid.
export function generateStaticParams() {
  return [
    { slug: "ai-program-importer" },
    { slug: "real-estate-simulator" },
    { slug: "saas-pricing-calculator" },
    { slug: "reddit-insights" },
    { slug: "media-asset-quiz" },
    { slug: "wordpress-sites" },
  ];
}

// Template, one per project. Content is the AI Program Importer for now;
// real per-project copy and screenshots come later.
export default function CaseStudyPage() {
  return <CaseStudy />;
}
