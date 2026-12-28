import type { Metadata } from "next";

export const SITE_NAME = "blaze-motion";

export const SOURCE_URL: string | null = null;

export const DEFAULT_DESCRIPTION =
  "Motion presets as plain objects you spread onto the elements you already wrote. Every value lives in one config file you own, installed into your own repo with one command.";

export const DEFAULT_KEYWORDS = [
  "blaze-motion",
  "React animation",
  "motion presets",
  "shadcn registry",
  "Next.js animation",
  "React 19",
  "Tailwind CSS",
  "prefers-reduced-motion",
];

export const SITE_AUTHOR = {
  name: "Asmit Kumar Sah",
  url: "https://asmitsah.com.np",
} as const;

export const LAST_UPDATED = new Date("2026-12-28");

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
  title: Metadata["title"];
  ogTitle?: string;
  description?: string;
  path: string;
  keywords?: string[];
  ogType?: "website" | "article";
  imagePath?: string;
  imageAlt?: string;
};

function resolveSocialTitle(
  title: Metadata["title"],
  ogTitle?: string,
): string {
  if (ogTitle) return ogTitle;
  if (typeof title === "string") return title;
  if (title && typeof title === "object") {
    if ("absolute" in title && title.absolute) return title.absolute;
    if ("default" in title && title.default) return title.default;
  }
  return SITE_NAME;
}

export function pageMetadata({
  title,
  ogTitle,
  description = DEFAULT_DESCRIPTION,
  path,
  keywords,
  ogType = "website",
  imagePath = OG_IMAGE.path,
  imageAlt = OG_IMAGE.alt,
}: PageMetadataInput): Metadata {
  const url = canonical(path);
  const socialTitle = resolveSocialTitle(title, ogTitle);
  const images = [
    {
      url: canonical(imagePath),
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
      alt: imageAlt,
    },
  ];

  // Next REPLACES openGraph/twitter wholesale when a child route sets either, and the root
  // opengraph-image file does NOT reach child routes — so every route stamps the full object.
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      locale: "en_US",
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      url,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}
