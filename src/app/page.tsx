import type { Metadata } from "next";
import { AntiWrapperBento } from "@/components/sections/anti-wrapper-bento";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallMatrix } from "@/components/sections/install-matrix";
import { KineticCta } from "@/components/sections/kinetic-cta";
import { KineticMarquee } from "@/components/sections/kinetic-marquee";
import { PaperGrain } from "@/components/sections/paper-grain";
import { PresetLaboratory } from "@/components/sections/preset-laboratory";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "blaze-motion — React animation that does not change your markup",
  path: "/",
});

export default function Home() {
  return (
    <>
      <PaperGrain />
      <HeroSection />
      <KineticMarquee />
      <AntiWrapperBento />
      <PresetLaboratory />
      <InstallMatrix />
      <FaqAccordion />
      <KineticCta />
    </>
  );
}
