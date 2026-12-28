import {
  RiFolderSettingsLine,
  RiSparklingFill,
  RiTerminalBoxLine,
} from "@remixicon/react";
import { CopyButton } from "@/components/docs/copy-button";
import {
  PackageManagerCommand,
  PackageManagerPicker,
  PackageManagerProvider,
} from "@/components/sections/install-package-manager";
import { Badge } from "@/components/ui/badge";
import { Div, ELEMENT_COUNT } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { presets } from "@/lib/registry";

const CODE_EXAMPLES = {
  provider: `// app/layout.tsx
import { MotionProvider } from "@/lib/motion";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}`,
  usage: `// components/feature-hero.tsx
import { Div, H1, P } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function FeatureHero() {
  return (
    <Div {...slideUp} className="container py-12">
      <H1 {...slideUp} className="text-h1 font-bold">
        Next-Gen Experience
      </H1>
      <P {...fadeUp} className="text-lead text-ink-soft">
        Animated seamlessly with zero wrapper divs.
      </P>
    </Div>
  );
}`,
};

export function InstallMatrix() {
  return (
    <section className="container gutter-x section-y">
      <PackageManagerProvider>
        <div className="flex flex-col items-start gap-3">
          <Badge tone="blaze" className="gap-1.5 font-mono text-xs">
            <RiTerminalBoxLine className="size-3.5 text-blaze-2" />
            INTEGRATION WORKFLOW
          </Badge>
          <h2 className="max-w-3xl text-h2 text-balance">
            Three steps. In your codebase in 30 seconds.
          </h2>
          <p className="max-w-2xl text-lead text-pretty text-ink-soft">
            Built as a copy-paste shadcn registry distribution. The code lives
            in your repo at your paths.
          </p>

          <PackageManagerPicker />
        </div>

        <div className="relative mt-12 flex flex-col gap-10">
          <Div
            {...slideUp}
            className="relative grid items-start gap-6 rounded-2xl border border-line bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-blaze font-display text-base font-bold text-blaze-ink shadow-blaze-sm">
                  01
                </span>
                <span className="rounded bg-blaze-tint px-2.5 py-0.5 font-mono text-xs font-bold text-blaze-text">
                  Terminal Pull
                </span>
              </div>
              <h3 className="mt-4 text-h3">Run the CLI</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Downloads the core engine, {presets.length} presets, and{" "}
                {ELEMENT_COUNT} element exports directly into your{" "}
                <code className="rounded bg-paper-2 px-1 py-0.5 font-mono text-ink">
                  lib/motion/
                </code>{" "}
                folder.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink-soft">
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  ~4KB gzipped
                </span>
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  100% Type-safe
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-8">
              <PackageManagerCommand />
              <p className="mt-2 text-right font-mono text-xs text-ink-soft">
                Official shadcn registry distribution
              </p>
            </div>
          </Div>

          <Div
            {...slideUp}
            className="relative grid items-start gap-6 rounded-2xl border border-line bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-clip font-display text-base font-bold text-clip-fill-ink shadow-clip-sm">
                  02
                </span>
                <span className="rounded bg-clip-soft px-2.5 py-0.5 font-mono text-xs font-bold text-clip-ink">
                  app/layout.tsx
                </span>
              </div>
              <h3 className="mt-4 text-h3">Mount the Provider</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Wrap your root layout with{" "}
                <code className="rounded bg-paper-2 px-1 py-0.5 font-mono text-ink">
                  &lt;MotionProvider&gt;
                </code>
                . It asynchronously loads motion features and respects OS
                reduced-motion settings.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink-soft">
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  Lazy loaded
                </span>
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  0ms blocking time
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-line bg-paper-2 p-4 font-mono text-xs text-ink shadow-soft lg:col-span-8">
              <CopyButton
                value={CODE_EXAMPLES.provider}
                label="Copy provider snippet"
                className="absolute top-3 right-3 rounded-md border-line bg-card hover:bg-paper hover:text-ink [&_svg:not([class*='size-'])]:size-3.5"
              />
              {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable code example, WCAG 2.1.1 */}
              <pre
                // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
                tabIndex={0}
                role="region"
                aria-label="MotionProvider setup code"
                className="overflow-x-auto pr-12 leading-relaxed"
              >
                <code>{CODE_EXAMPLES.provider}</code>
              </pre>
            </div>
          </Div>

          <Div
            {...slideUp}
            className="relative grid items-start gap-6 rounded-2xl border border-line bg-card p-6 shadow-card transition-shadow hover:shadow-card-hover sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-green font-display text-base font-bold text-green-fill-ink">
                  03
                </span>
                <span className="rounded bg-green-soft px-2.5 py-0.5 font-mono text-xs font-bold text-green-ink">
                  JSX Spread
                </span>
              </div>
              <h3 className="mt-4 text-h3">Spread onto Elements</h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                Import capitalized HTML elements and spread presets directly. No
                wrappers, no extra `div` layers, and complete layout fidelity.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink-soft">
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  Zero wrapper nodes
                </span>
                <span className="rounded bg-paper-2 px-2 py-0.5 font-mono">
                  Semantic HTML
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-line bg-paper-2 p-4 font-mono text-xs text-ink shadow-soft lg:col-span-8">
              <CopyButton
                value={CODE_EXAMPLES.usage}
                label="Copy usage snippet"
                className="absolute top-3 right-3 rounded-md border-line bg-card hover:bg-paper hover:text-ink [&_svg:not([class*='size-'])]:size-3.5"
              />
              {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable code example, WCAG 2.1.1 */}
              <pre
                // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
                tabIndex={0}
                role="region"
                aria-label="Preset spread usage code"
                className="overflow-x-auto pr-12 leading-relaxed"
              >
                <code>{CODE_EXAMPLES.usage}</code>
              </pre>
            </div>
          </Div>
        </div>
      </PackageManagerProvider>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-card p-6 shadow-soft">
        <div className="flex items-center gap-3.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-blaze-tint text-blaze-text shadow-blaze-sm">
            <RiFolderSettingsLine className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-ink sm:text-base">
              Your config.ts is 100% yours and never overwritten
            </p>
            <p className="text-xs text-ink-soft">
              When you pull updated presets, your custom timing values, easing
              curves, and travel tokens remain permanently preserved.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-soft px-3.5 py-1 font-mono text-xs font-bold text-green-ink">
          <RiSparklingFill className="size-3.5" />
          Consumer-Owned Architecture
        </span>
      </div>
    </section>
  );
}
