import {
  RiArrowRightLine,
  RiFireFill,
  RiFlashlightLine,
} from "@remixicon/react";
import { MotionMascot } from "@/components/brand/motion-mascot";
import { CopyButton } from "@/components/docs/copy-button";
import { Button } from "@/components/ui/button";
import { installCommand } from "@/lib/install-command";
import { ELEMENT_COUNT } from "@/lib/motion";
import { presets } from "@/lib/registry";

export function KineticCta() {
  return (
    <section className="container gutter-x section-y-loose">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-card p-8 shadow-float sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 -z-0 h-96 w-96 rounded-full bg-blaze-tint blur-3xl opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 -z-0 h-96 w-96 rounded-full bg-clip-soft blur-3xl opacity-50"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-paper-2/80 px-3.5 py-1 text-xs font-semibold text-ink">
              <RiFireFill className="size-3.5 text-blaze-2" />
              <span>READY TO SHIP IN YOUR PROJECT</span>
            </div>

            <h2 className="mt-5 text-h1 text-balance">
              Stop wrapping divs.
              <br />
              <span className="text-blaze">Start spreading motion.</span>
            </h2>

            <p className="mt-4 max-w-xl text-lead text-pretty text-ink-soft">
              Install the complete motion engine, {presets.length} production
              presets, and {ELEMENT_COUNT} animated HTML elements directly into
              your repository with one command.
            </p>

            <div className="mt-8 flex w-full max-w-2xl items-center justify-between gap-3 rounded-xl border border-line bg-paper-2 p-3 font-mono text-xs text-ink shadow-soft sm:text-sm">
              {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable install command, WCAG 2.1.1 */}
              <span
                // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
                tabIndex={0}
                role="region"
                aria-label="Install command"
                className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap pr-2"
              >
                {installCommand}
              </span>
              <CopyButton
                value={installCommand}
                label="Copy the complete engine install command"
                className="size-11 shrink-0 md:size-8"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                href="/components"
                size="lg"
                className="gap-2 shadow-blaze-sm"
              >
                <RiFlashlightLine className="size-4 text-blaze-ink" />
                Explore All Presets
              </Button>
              <Button
                href="/components/fade-up"
                variant="outline"
                size="lg"
                className="gap-2"
              >
                Read Documentation
                <RiArrowRightLine className="size-4" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative flex flex-col items-center">
              <div className="bubble max-w-48 border border-line bg-card px-4 py-2.5 text-center text-xs font-semibold text-ink shadow-soft">
                Zero wrapper components, 100% pure JSX spread!
              </div>
              <MotionMascot
                width={140}
                className="mt-4 h-auto w-32 sm:w-36 lg:w-44"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
