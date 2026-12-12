import type { Metadata } from "next";
import OffScreenContent from "@/components/offscreen/OffScreenContent";

export const metadata: Metadata = {
  title: "Off-screen · Glory",
  description: "Books, dance, languages and K-dramas — Glory off the keyboard.",
};

export default function OffScreenPage() {
  return <OffScreenContent />;
}
