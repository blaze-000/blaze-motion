import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/cta-section";
import { DecisionsSection } from "@/components/sections/decisions-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallSection } from "@/components/sections/install-section";
import { ValuesSection } from "@/components/sections/values-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "blaze-motion — animation that does not change your markup",
  description:
    "Motion presets as plain objects you spread onto the elements you already wrote. No wrapper components, no extra DOM nodes, installed into your own repo with one command.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <ValuesSection />
      <InstallSection />
      <DecisionsSection />
      <CtaSection />
    </>
  );
}
