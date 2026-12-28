import type { Metadata } from "next";
import { AntiWrapperBento } from "@/components/sections/anti-wrapper-bento";
import { FAQS, FaqAccordion } from "@/components/sections/faq-accordion";
import { HeroSection } from "@/components/sections/hero-section";
import { InstallMatrix } from "@/components/sections/install-matrix";
import { KineticCta } from "@/components/sections/kinetic-cta";
import { KineticMarquee } from "@/components/sections/kinetic-marquee";
import { PaperGrain } from "@/components/sections/paper-grain";
import { PresetLaboratory } from "@/components/sections/preset-laboratory";
import { JsonLd } from "@/components/seo/json-ld";
import {
  canonical,
  DEFAULT_DESCRIPTION,
  pageMetadata,
  SITE_AUTHOR,
  SITE_NAME,
} from "@/lib/seo";

const HOME_TITLE =
  "blaze-motion — React animation that does not change your markup";

export const metadata: Metadata = pageMetadata({
  title: { absolute: HOME_TITLE },
  ogTitle: HOME_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

const homeUrl = canonical("/");

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: homeUrl,
  description: DEFAULT_DESCRIPTION,
  author: {
    "@type": "Person",
    name: SITE_AUTHOR.name,
    url: SITE_AUTHOR.url,
  },
};

const softwareApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  url: homeUrl,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Cross-platform",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: SITE_AUTHOR.name,
    url: SITE_AUTHOR.url,
  },
};

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Home() {
  return (
    <>
      <JsonLd data={websiteJsonLd} />
      <JsonLd data={softwareApplicationJsonLd} />
      <JsonLd data={faqPageJsonLd} />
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
