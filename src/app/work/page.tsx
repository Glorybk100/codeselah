import type { Metadata } from "next";
import WorkContent from "@/components/work/WorkContent";

export const metadata: Metadata = {
  title: "Work · Glory",
  description: "Projects designed and built by Glory, from AI tools to calculators.",
};

export default function WorkPage() {
  return <WorkContent />;
}
