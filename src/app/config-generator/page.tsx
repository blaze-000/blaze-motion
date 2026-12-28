import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/json-ld";
import { ConfigStudio } from "@/components/tools/config-studio";
import { canonical, pageMetadata, SITE_AUTHOR, SITE_NAME } from "@/lib/seo";

const CONFIG_GENERATOR_TITLE = "config.ts Generator & Studio";
const CONFIG_GENERATOR_DESCRIPTION =
  "Visual physics tuner for blaze-motion. Customize animation durations, travel distances, cubic-bezier easing curves, and generate your repo config.";

export const metadata: Metadata = pageMetadata({
  title: CONFIG_GENERATOR_TITLE,
  description: CONFIG_GENERATOR_DESCRIPTION,
  path: "/config-generator",
  imagePath: "/config-generator/opengraph-image",
  imageAlt: `${CONFIG_GENERATOR_TITLE} — ${SITE_NAME}`,
});

const configGeneratorUrl = canonical("/config-generator");

const webApplicationJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: CONFIG_GENERATOR_TITLE,
  description: CONFIG_GENERATOR_DESCRIPTION,
  url: configGeneratorUrl,
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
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

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: canonical("/"),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Config Studio",
      item: configGeneratorUrl,
    },
  ],
};

export default function ConfigGeneratorPage() {
  return (
    <div className="container gutter-x section-y-tight">
      <JsonLd data={webApplicationJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-xs font-medium text-ink-soft"
      >
        <Link href="/" className="transition-colors hover:text-ink">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-ink">
          Config Studio
        </span>
      </nav>
      <ConfigStudio />
    </div>
  );
}
