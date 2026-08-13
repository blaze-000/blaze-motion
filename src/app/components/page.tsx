import { RiArrowRightLine } from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/docs/callout";
import { CodeBlock } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import {
  derivedSnippet,
  fadeUpSnippet,
  getConfigSnippet,
  overrideSnippet,
  providerSnippet,
} from "@/components/docs/snippets";
import { Step, Steps } from "@/components/docs/steps";
import { installCommand, presets } from "@/lib/registry";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Motion presets",
  description:
    "Entrance presets you spread onto your own elements — setup, customisation and the preset catalog.",
  path: "/components",
});

export default async function ComponentsPage() {
  const configSnippet = await getConfigSnippet();
  return (
    <div className="flex flex-col gap-16">
      <header id="overview" className="scroll-mt-24">
        <p className="font-mono text-sm text-muted-foreground">blaze-motion</p>
        <h1 className="mt-3 text-h1">Motion presets</h1>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-muted-foreground">
          Spread onto your own elements. No wrappers, no extra DOM nodes.
        </p>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
          Copy-paste through a shadcn registry. The files land in your repo and
          you import them from your own paths.
        </p>
      </header>

      <DocSection id="setup" title="Setup">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Requires React 19 — the provider uses two React 19-only constructs
          (context-as-provider, <span className="font-mono">ref</span> as a
          plain prop) and breaks on React 18.
        </p>
        <Steps>
          <Step title="Add the engine">
            <CodeBlock code={installCommand} lang="bash" />
          </Step>
          <Step title="Mount the provider once, at the root">
            <CodeBlock code={providerSnippet} />
            <p className="text-sm leading-6 text-muted-foreground">
              A lazily-loaded feature bundle behind{" "}
              <span className="font-mono">LazyMotion strict</span>, with{" "}
              <span className="font-mono">reducedMotion=&quot;user&quot;</span>{" "}
              honoured for you.
            </p>
          </Step>
        </Steps>
      </DocSection>

      <DocSection id="usage" title="Usage">
        <CodeBlock code={fadeUpSnippet} />
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          A preset is a plain object and the barrel carries no{" "}
          <span className="font-mono">&quot;use client&quot;</span>, so a Server
          Component can import one as data.
        </p>
        <Callout>
          No element to spread onto means the animation is on the wrong element,
          not that you need a div. A div added to carry an animation becomes the
          flex or grid child instead of the real one.
        </Callout>
      </DocSection>

      <DocSection id="customisation" title="Customisation">
        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Globally — config.ts</h3>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Every tunable number lives here. No literal value appears anywhere
            else; every preset derives from this file.
          </p>
          <CodeBlock code={configSnippet} lang="ts" />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Once — after the spread</h3>
          <CodeBlock code={overrideSnippet} />
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">
            Repeatedly — in a file you own
          </h3>
          <CodeBlock code={derivedSnippet} lang="ts" />
        </div>
      </DocSection>

      <DocSection id="catalog" title="Presets">
        <div className="grid gap-4 md:grid-cols-2">
          {presets.map((preset) => (
            <Link
              key={preset.slug}
              href={`/components/${preset.slug}`}
              className="group flex flex-col rounded-xl border bg-background p-6 transition-colors hover:bg-secondary/40"
            >
              <span className="flex items-center gap-2 font-mono text-base font-medium">
                {preset.name}
                <RiArrowRightLine
                  aria-hidden
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                />
              </span>
              <span className="mt-3 text-sm leading-6 text-muted-foreground">
                {preset.summary}
              </span>
            </Link>
          ))}
        </div>
      </DocSection>
    </div>
  );
}
