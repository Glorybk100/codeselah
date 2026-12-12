import Hero from "@/components/home/Hero";
import GloryBand from "@/components/home/GloryBand";
import SelectedWork from "@/components/home/SelectedWork";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import OffscreenTeaser from "@/components/home/OffscreenTeaser";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <GloryBand />
      <SelectedWork />
      <Services />
      <Testimonials />
      <OffscreenTeaser />
      <FinalCTA />
    </main>
  );
}
