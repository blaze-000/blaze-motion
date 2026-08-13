import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Callout } from "@/components/docs/callout";
import { CodeBlock, DemoSource } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import { DocTabs } from "@/components/docs/doc-tabs";
import { ManualInstall } from "@/components/docs/manual-install";
import { PreviewFrame } from "@/components/docs/preview-frame";
import { ConfigTable, TargetTable } from "@/components/docs/props-table";
import {
  getPreset,
  installCommand,
  presets,
  usageSnippet,
} from "@/lib/registry";
import { pageMetadata } from "@/lib/seo";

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
    title: `${preset.name} — entrance preset`,
    description: preset.summary,
    path: `/components/${preset.slug}`,
  });
}

export default async function PresetPage({
  params,
}: PageProps<"/components/[slug]">) {
  const { slug } = await params;
  const preset = getPreset(slug);
  if (!preset) notFound();

  const Demo = preset.demo.component;
  const companion = preset.companion;
  const Companion =
    companion?.role === "at-fold" ? companion.demo.component : null;

  return (
    <article className="flex flex-col gap-16">
      <header>
        <p className="text-sm text-muted-foreground">Preset</p>
        <h1 className="mt-3 font-mono text-h1">{preset.name}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-muted-foreground">
          {preset.summary}
        </p>
      </header>

      <div className="flex flex-col gap-4">
        <DocTabs
          tabs={[
            {
              value: "preview",
              label: "Preview",
              content: (
                <PreviewFrame>
                  <Demo />
                </PreviewFrame>
              ),
            },
            {
              value: "code",
              label: "Code",
              content: <DemoSource file={preset.demo.file} />,
            },
          ]}
        />
        {companion?.role === "at-fold" ? (
          <Callout>
            <span className="font-mono">{preset.name}</span> writes{" "}
            <span className="font-mono">opacity: 0</span> into the
            server-rendered HTML. Below the fold that is what you want; above it
            you ship a blank hero that stays blank if JavaScript is slow,
            blocked or broken —{" "}
            <Link
              href="#above-the-fold"
              className="text-foreground underline underline-offset-4"
            >
              use {companion.name} there instead
            </Link>
            .
          </Callout>
        ) : null}
        {companion?.role === "other-half" ? (
          <Callout>
            <span className="font-mono">{companion.name}</span> sets{" "}
            <span className="font-mono">opacity</span> to{" "}
            <span className="font-mono">fade.from</span> in its hidden variant,
            so every item ships invisible in the server-rendered HTML. The gate
            is real; the name is the only thing that hides it, because{" "}
            <span className="font-mono">{companion.name}</span> carries none of
            the <span className="font-mono">fade</span> /{" "}
            <span className="font-mono">slide</span> /{" "}
            <span className="font-mono">zoom</span> prefixes that advertise this
            property —{" "}
            <Link
              href="#other-half"
              className="text-foreground underline underline-offset-4"
            >
              keep a staggered list below the fold
            </Link>
            .
          </Callout>
        ) : null}
      </div>

      <DocSection id="usage" title="Usage">
        <CodeBlock code={usageSnippet(preset)} />
      </DocSection>

      {companion?.role === "at-fold" && Companion ? (
        <DocSection
          id="above-the-fold"
          title={`Above the fold: ${companion.name}`}
        >
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            {companion.summary}
          </p>
          <DocTabs
            tabs={[
              {
                value: "preview",
                label: "Preview",
                content: (
                  <PreviewFrame>
                    <Companion />
                  </PreviewFrame>
                ),
              },
              {
                value: "code",
                label: "Code",
                content: <DemoSource file={companion.demo.file} />,
              },
            ]}
          />
          <TargetTable rows={companion.targets} />
        </DocSection>
      ) : null}

      {companion?.role === "other-half" ? (
        <DocSection id="other-half" title={`The other half: ${companion.name}`}>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            {companion.summary}
          </p>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">
              What {companion.name} sets on each item
            </h3>
            <TargetTable rows={companion.targets} />
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">How long each item takes</h3>
            <ConfigTable rows={companion.transition} />
          </div>
        </DocSection>
      ) : null}

      <DocSection id="installation" title="Installation">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          This command installs the engine as a whole, not a single preset, so
          it is identical on every preset page.
        </p>
        <DocTabs
          tabs={[
            {
              value: "cli",
              label: "CLI",
              content: <CodeBlock code={installCommand} lang="bash" />,
            },
            {
              value: "manual",
              label: "Manual",
              content: <ManualInstall />,
            },
          ]}
        />
      </DocSection>

      <DocSection id="props" title="Props and tokens">
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          <span className="font-mono">{preset.name}</span> is an object, not a
          component, so it has no props of its own.
        </p>

        {preset.targets.length ? (
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-medium">What it sets</h3>
            <TargetTable rows={preset.targets} />
          </div>
        ) : (
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            <span className="font-mono">{preset.name}</span> sets no properties
            of its own. Everything it contributes is in the transition below.
          </p>
        )}

        <div className="flex flex-col gap-4">
          <h3 className="text-lg font-medium">Transition and viewport</h3>
          <ConfigTable rows={preset.transition} />
        </div>

        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Every motion prop the preset does not set —{" "}
          <span className="font-mono">whileHover</span>,{" "}
          <span className="font-mono">whileTap</span>,{" "}
          <span className="font-mono">whileFocus</span> — stays available at the
          call site. Write it after the spread and it wins.
        </p>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          <span className="font-mono">layout</span> and{" "}
          <span className="font-mono">drag</span> need the{" "}
          <span className="font-mono">domMax</span> feature bundle, not{" "}
          <span className="font-mono">domAnimation</span> — swap the lazy import
          in <span className="font-mono">provider.tsx</span>. It adds roughly
          13kb gzipped on top of <span className="font-mono">domAnimation</span>
          .
        </p>
      </DocSection>
    </article>
  );
}
