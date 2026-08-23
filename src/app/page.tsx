import type { Metadata } from "next";
import { ArgumentSection } from "@/components/sections/argument-section";
import { CatalogSection } from "@/components/sections/catalog-section";
import { CtaSection } from "@/components/sections/cta-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ImageStrip } from "@/components/sections/image-strip";
import { InstallSection } from "@/components/sections/install-section";
import { PaperGrain } from "@/components/sections/paper-grain";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "blaze-motion — animation that does not change your markup",
  description:
    "Motion presets as plain objects you spread onto the elements you already wrote. Every value lives in one config file you own, installed into your own repo with one command.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <PaperGrain />
      <HeroSection />
      <ArgumentSection />
      <CatalogSection />
      <ImageStrip />
      <InstallSection />
      <CtaSection />
    </>
  );
}
