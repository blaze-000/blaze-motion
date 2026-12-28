import { RiArrowRightLine, RiEqualizerLine } from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import {
  customPresetSnippet,
  delaySnippet,
  fadeUpSnippet,
  getConfigSnippet,
  overrideSnippet,
  providerSnippet,
} from "@/components/docs/snippets";
import { Step, Steps } from "@/components/docs/steps";
import { JsonLd } from "@/components/seo/json-ld";
import { installCommand, presets } from "@/lib/registry";
import { canonical, pageMetadata, SITE_NAME } from "@/lib/seo";

const COMPONENTS_DESCRIPTION =
  "Entrance presets you spread onto your own elements — setup, customisation and the preset catalog.";

export const metadata: Metadata = pageMetadata({
  title: "Motion presets",
  description: COMPONENTS_DESCRIPTION,
  path: "/components",
  imagePath: "/components/opengraph-image",
  imageAlt: `Motion presets — ${SITE_NAME}`,
});

const componentsUrl = canonical("/components");

const collectionPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Motion presets",
  description: COMPONENTS_DESCRIPTION,
  url: componentsUrl,
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "blaze-motion preset catalog",
  numberOfItems: presets.length,
  itemListElement: presets.map((preset, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: preset.title,
    url: canonical(`/components/${preset.slug}`),
  })),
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
      item: componentsUrl,
    },
  ],
};

export default async function ComponentsPage() {
  const configSnippet = await getConfigSnippet();
  return (
    <div className="flex flex-col gap-16">
      <JsonLd data={collectionPageJsonLd} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <header id="overview" className="scroll-mt-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-2 text-xs font-medium text-ink-soft"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-ink">
            Components
          </span>
        </nav>
        <h1 className="text-h1 text-balance">Motion presets</h1>
        <p className="mt-6 max-w-2xl text-lead text-pretty text-ink-soft">
          Spread onto your own elements.
        </p>
        <p className="mt-4 max-w-2xl text-body text-pretty text-ink-soft">
          Copy-paste through a shadcn registry. The files land in your repo and
          you import them from your own paths.
        </p>
      </header>

      <DocSection id="setup" title="Setup">
        <p className="max-w-2xl text-body text-ink-soft">
          Requires React 19 — the provider uses two React 19-only constructs
          (context-as-provider, <span className="font-mono">ref</span> as a
          plain prop) and breaks on React 18.
        </p>
        <Steps>
          <Step title="Add the engine">
            <CodeBlock
              code={installCommand}
              lang="bash"
              label="engine install command"
            />
          </Step>
          <Step title="Mount the provider once, at the root">
            <CodeBlock code={providerSnippet} label="provider setup snippet" />
            <p className="text-body text-ink-soft">
              A lazily-loaded feature bundle behind{" "}
              <span className="font-mono">LazyMotion strict</span>, with{" "}
              <span className="font-mono">reducedMotion=&quot;user&quot;</span>{" "}
              set. Under that preference motion cuts transform and positional
              properties — <span className="font-mono">x</span>,{" "}
              <span className="font-mono">y</span>,{" "}
              <span className="font-mono">scale</span> — straight to their end
              value and animates the rest. Each preset table names which is
              which.
            </p>
          </Step>
        </Steps>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <CodeBlock code={fadeUpSnippet} label="usage snippet" />
        <p className="max-w-2xl text-body text-ink-soft">
          A preset is a plain object and the barrel carries no{" "}
          <span className="font-mono">&quot;use client&quot;</span>, so a Server
          Component can import one as data.
        </p>
      </DocSection>

      <DocSection id="customisation" title="Customisation">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Globally — config.ts</h3>
          <p className="max-w-2xl text-body text-ink-soft">
            Every tunable number lives here. No literal value appears anywhere
            else; every preset derives from this file.{" "}
            <Link
              href="/config-generator"
              className="inline-flex items-center gap-1 font-semibold text-clip-ink underline-offset-4 hover:underline"
            >
              <RiEqualizerLine aria-hidden="true" className="size-3.5" />
              Tune these tokens visually in Config Studio
            </Link>
            .
          </p>
          <CodeBlock code={configSnippet} lang="ts" label="config.ts file" />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Once — after the spread</h3>
          <CodeBlock code={overrideSnippet} label="one-off override snippet" />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">In sequence — withDelay</h3>
          <p className="max-w-2xl text-body text-ink-soft">
            Returns a copy of the preset with a delay on its transition. It
            sequences siblings that are not a list — a stagger needs one parent
            owning the variants and children that inherit them.
          </p>
          <CodeBlock code={delaySnippet} label="withDelay sequencing snippet" />
        </div>
      </DocSection>

      <DocSection id="authoring" title="Your own presets">
        <p className="max-w-2xl text-body text-ink-soft">
          A preset is a plain object typed{" "}
          <span className="font-mono">TargetPreset</span> — the annotation every
          shipped preset carries, and what{" "}
          <span className="font-mono">withDelay</span> takes.{" "}
          <span className="font-mono">VariantPreset</span> types the other
          shape, a named <span className="font-mono">hidden</span> and{" "}
          <span className="font-mono">visible</span> pair, which is what{" "}
          <span className="font-mono">staggerParent</span> and{" "}
          <span className="font-mono">staggerChild</span> are.
        </p>
        <CodeBlock
          code={customPresetSnippet}
          lang="ts"
          label="custom preset snippet"
        />
      </DocSection>

      <DocSection id="catalog" title="Presets">
        <div className="grid gap-4 md:grid-cols-2">
          {presets.map((preset) => (
            <Link
              key={preset.slug}
              href={`/components/${preset.slug}`}
              className="group flex flex-col rounded-card border border-line bg-card p-6 transition-colors hover:bg-paper-2"
            >
              <span className="flex items-center gap-2 font-mono text-base font-semibold text-ink">
                {preset.title}
                <RiArrowRightLine
                  aria-hidden="true"
                  className="size-4 text-ink-soft transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <span className="mt-3 text-body text-ink-soft">
                {preset.summary}
              </span>
            </Link>
          ))}
        </div>
      </DocSection>
    </div>
  );
}
