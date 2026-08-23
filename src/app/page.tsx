import type { Metadata } from "next";
import { ArgumentSection } from "@/components/sections/argument-section";
import { CatalogSection } from "@/components/sections/catalog-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallSection } from "@/components/sections/install-section";
import { KeyframeBand } from "@/components/sections/keyframe-band";
import { PaperGrain } from "@/components/sections/paper-grain";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "blaze-motion — animation that does not change your markup",
  path: "/",
});

export default function Home() {
  return (
    <>
      <PaperGrain />
      <HeroSection />
      <ArgumentSection />
      <CatalogSection />
      <KeyframeBand />
      <InstallSection />
      <CtaSection />
    </>
  );
}
