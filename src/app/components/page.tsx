import { RiArrowRightLine } from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import {
  configAdditionsSnippet,
  customPresetSnippet,
  delaySnippet,
  fadeUpSnippet,
  getConfigMigration,
  getConfigSnippet,
  overrideSnippet,
  providerSnippet,
} from "@/components/docs/snippets";
import { Step, Steps } from "@/components/docs/steps";
import { installCommand, presets, updateCommand } from "@/lib/registry";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Motion presets",
  description:
    "Entrance presets you spread onto your own elements — setup, customisation and the preset catalog.",
  path: "/components",
});

export default async function ComponentsPage() {
  const configSnippet = await getConfigSnippet();
  const migration = await getConfigMigration();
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
        <CodeBlock code={fadeUpSnippet} />
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          A preset is a plain object and the barrel carries no{" "}
          <span className="font-mono">&quot;use client&quot;</span>, so a Server
          Component can import one as data.
        </p>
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
          <h3 className="text-lg font-medium">In sequence — withDelay</h3>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Returns a copy of the preset with a delay on its transition. It
            sequences siblings that are not a list — a stagger needs one parent
            owning the variants and children that inherit them.
          </p>
          <CodeBlock code={delaySnippet} />
        </div>
      </DocSection>

      <DocSection id="authoring" title="Your own presets">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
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
        <CodeBlock code={customPresetSnippet} lang="ts" />
      </DocSection>

      <DocSection id="updating" title="Updating">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Ships every engine file except{" "}
          <span className="font-mono">{migration.target}</span>, which stays
          yours.
        </p>
        <CodeBlock code={updateCommand} lang="bash" />

        {migration.additions.length ? (
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">
              New values for{" "}
              <span className="font-mono">{migration.target}</span>
            </h3>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              The command above never ships that file, so these lines go into
              your copy by hand.
            </p>
            <CodeBlock
              code={configAdditionsSnippet(migration.additions)}
              lang="ts"
            />
          </div>
        ) : (
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            Every value the current presets read is already in the copy you
            installed. Nothing to paste.
          </p>
        )}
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
                {preset.title}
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
