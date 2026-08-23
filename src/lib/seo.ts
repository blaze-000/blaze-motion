import type { Metadata } from "next";

export const SITE_NAME = "blaze-motion";

export const SOURCE_URL: string | null = null;

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return new URL(configured).origin;
  if (process.env.NODE_ENV === "development") return "http://localhost:3000";
  throw new Error(
    "NEXT_PUBLIC_SITE_URL is not set. Every canonical, og:url, sitemap entry and the shadcn install command is derived from it, so building without it would publish another origin's URLs silently. Run `cp .env.example .env.local` (or set the variable in your deploy environment) and build again.",
  );
}

export const SITE_URL = resolveSiteUrl();

export function canonical(path: string): string {
  const url = new URL(path, SITE_URL).toString();
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

export const OG_IMAGE = {
  path: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "blaze-motion — animation that does not change your markup.",
} as const;

type PageMetadataInput = {
  title: string;
  description?: string;
  path: string;
};

export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = canonical(path);
  const images = [
    {
      url: canonical(OG_IMAGE.path),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt: OG_IMAGE.alt,
    },
  ];

  // Next REPLACES openGraph/twitter wholesale when a child route sets either, and the root
  // opengraph-image file does NOT reach child routes — so every route stamps the full object.
  return {
    title,
    ...(description ? { description } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      ...(description ? { description } : {}),
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      ...(description ? { description } : {}),
      images,
    },
  };
}
