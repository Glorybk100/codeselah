import type { Metadata } from "next";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About · Glory",
  description: "Glory is a full-stack developer who cares how things feel.",
};

export default function AboutPage() {
  return <AboutContent />;
}
