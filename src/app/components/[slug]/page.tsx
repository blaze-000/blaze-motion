import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiEqualizerLine,
} from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import { DocTabs } from "@/components/docs/doc-tabs";
import { PresetPreviewStage } from "@/components/docs/preset-preview-stage";
import { ConfigTable, TargetTable } from "@/components/docs/props-table";
import { JsonLd } from "@/components/seo/json-ld";
import { buttonVariants } from "@/components/ui/button";
import {
  getPreset,
  metaDescription,
  presetInstallCommand,
  presets,
} from "@/lib/registry";
import { canonical, pageMetadata, SITE_AUTHOR, SITE_NAME } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return presets.map((preset) => ({ slug: preset.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const preset = getPreset(slug);
  if (!preset) return {};
  return pageMetadata({
    title: `${preset.title} — entrance preset`,
    description: metaDescription(preset.summary),
    path: `/components/${preset.slug}`,
    ogType: "article",
    imagePath: `/components/${preset.slug}/opengraph-image`,
    imageAlt: `${preset.title} — ${SITE_NAME} preset`,
  });
}

export default async function PresetPage({
  params,
}: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const preset = getPreset(slug);
  if (!preset) notFound();

  const currentIndex = presets.findIndex((entry) => entry.slug === preset.slug);
  const previousPreset =
    currentIndex > 0 ? presets[currentIndex - 1] : undefined;
  const nextPreset =
    currentIndex >= 0 && currentIndex < presets.length - 1
      ? presets[currentIndex + 1]
      : undefined;

  const presetUrl = canonical(`/components/${preset.slug}`);

  const techArticleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${preset.title} — entrance preset`,
    description: metaDescription(preset.summary),
    url: presetUrl,
    image: canonical(`/components/${preset.slug}/opengraph-image`),
    author: {
      "@type": "Person",
      name: SITE_AUTHOR.name,
      url: SITE_AUTHOR.url,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: canonical("/"),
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
        name: "Components",
        item: canonical("/components"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: preset.title,
        item: presetUrl,
      },
    ],
  };

  return (
    <article className="flex flex-col gap-16">
      <JsonLd data={techArticleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <header>
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-soft"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/components" className="transition-colors hover:text-ink">
            Components
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-mono text-ink">
            {preset.title}
          </span>
        </nav>
        <h1 className="font-mono text-h1">{preset.title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-pretty text-ink-soft">
          {preset.summary}
        </p>
      </header>

      <DocTabs
        tabs={[
          {
            value: "preview",
            label: "Interactive Preview",
            content: <PresetPreviewStage preset={preset} />,
          },
          {
            value: "code",
            label: "Code",
            content: (
              <CodeBlock
                code={preset.usage}
                label={`${preset.title} preview code`}
              />
            ),
          },
        ]}
      />

      <DocSection id="usage" title="Usage">
        <CodeBlock
          code={preset.usage}
          label={`${preset.title} usage snippet`}
        />
      </DocSection>

      <DocSection id="installation" title="Installation">
        <CodeBlock
          code={presetInstallCommand(preset)}
          lang="bash"
          label={`${preset.title} install command`}
        />
      </DocSection>

      <DocSection id="props" title="Props and tokens">
        {preset.targets.length ? (
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">What it sets</h3>
            <TargetTable rows={preset.targets} />
          </div>
        ) : null}

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Transition and viewport</h3>
          <ConfigTable rows={preset.transition} />
        </div>

        <p className="max-w-2xl text-body text-ink-soft">
          Every motion prop the preset does not set —{" "}
          <span className="font-mono">whileHover</span>,{" "}
          <span className="font-mono">whileTap</span>,{" "}
          <span className="font-mono">whileFocus</span> — stays available at the
          call site. Write it after the spread and it wins.
        </p>
        <p className="max-w-2xl text-body text-ink-soft">
          <span className="font-mono">layout</span> and{" "}
          <span className="font-mono">drag</span> need the{" "}
          <span className="font-mono">domMax</span> feature bundle, not{" "}
          <span className="font-mono">domAnimation</span> — swap the lazy import
          in <span className="font-mono">provider.tsx</span>. It adds roughly
          13kb gzipped on top of <span className="font-mono">domAnimation</span>
          .
        </p>
      </DocSection>

      <footer className="flex flex-col gap-6 border-t border-line pt-8">
        <div className="flex flex-col gap-4 rounded-card border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-semibold text-ink">
              Want custom timing for {preset.title}?
            </h2>
            <p className="text-sm text-ink-soft">
              Tune duration, travel distance, and easing tokens visually, then
              export your own config.ts.
            </p>
          </div>
          <Link
            href="/config-generator"
            className={cn(buttonVariants({ variant: "clip" }), "shrink-0")}
          >
            <RiEqualizerLine aria-hidden="true" />
            Open Config Studio
            <RiArrowRightLine aria-hidden="true" />
          </Link>
        </div>

        {previousPreset || nextPreset ? (
          <nav
            aria-label="Preset pagination"
            className="grid gap-4 sm:grid-cols-2"
          >
            {previousPreset ? (
              <Link
                href={`/components/${previousPreset.slug}`}
                className="group flex flex-col items-start gap-1 rounded-card border border-line bg-card p-5 transition-colors hover:bg-paper-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                  <RiArrowLeftLine
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:-translate-x-0.5"
                  />
                  Previous preset
                </span>
                <span className="font-mono text-base font-semibold text-ink">
                  {previousPreset.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextPreset ? (
              <Link
                href={`/components/${nextPreset.slug}`}
                className="group flex flex-col items-end gap-1 rounded-card border border-line bg-card p-5 text-right transition-colors hover:bg-paper-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-soft">
                  Next preset
                  <RiArrowRightLine
                    aria-hidden="true"
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
                <span className="font-mono text-base font-semibold text-ink">
                  {nextPreset.title}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </footer>
    </article>
  );
}
