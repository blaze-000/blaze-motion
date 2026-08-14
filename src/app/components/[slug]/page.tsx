import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CodeBlock, DemoSource } from "@/components/docs/code-block";
import { DocSection } from "@/components/docs/doc-section";
import { DocTabs } from "@/components/docs/doc-tabs";
import { ManualInstall } from "@/components/docs/manual-install";
import { PreviewFrame } from "@/components/docs/preview-frame";
import { ConfigTable, TargetTable } from "@/components/docs/props-table";
import {
  getPreset,
  metaDescription,
  presetInstallCommand,
  presets,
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
    title: `${preset.title} — entrance preset`,
    description: metaDescription(preset.summary),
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

  return (
    <article className="flex flex-col gap-16">
      <header>
        <p className="text-sm text-muted-foreground">Preset</p>
        <h1 className="mt-3 font-mono text-h1">{preset.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-7 text-muted-foreground">
          {preset.summary}
        </p>
      </header>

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

      <DocSection id="usage" title="Usage">
        <CodeBlock code={preset.usage} />
      </DocSection>

      <DocSection id="installation" title="Installation">
        <DocTabs
          tabs={[
            {
              value: "cli",
              label: "CLI",
              content: (
                <CodeBlock code={presetInstallCommand(preset)} lang="bash" />
              ),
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
