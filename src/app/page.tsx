import type { Metadata } from "next";
import { CtaSection } from "@/components/sections/cta-section";
import { DecisionsSection } from "@/components/sections/decisions-section";
import { DriftSection } from "@/components/sections/drift-section";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallSection } from "@/components/sections/install-section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "blaze-motion — one motion config, not one per project",
  description:
    "The motion.dev provider and preset config, decided once and installed with one command instead of rewritten in every project.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <DriftSection />
      <InstallSection />
      <DecisionsSection />
      <CtaSection />
    </>
  );
}
