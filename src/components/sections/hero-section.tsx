import {
  RiArrowRightUpLine,
  RiFireFill,
  RiFlashlightFill,
} from "@remixicon/react";
import { HeroInteractiveStudio } from "@/components/sections/hero-interactive-studio";
import { InstallCommand } from "@/components/sections/install-command";
import { Button } from "@/components/ui/button";
import { ELEMENT_COUNT } from "@/lib/motion";
import { presets } from "@/lib/registry";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden section-y-tight">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-176 -translate-x-1/2 rounded-full bg-blaze-tint blur-3xl opacity-50 dark:opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 -z-10 h-80 w-80 rounded-full bg-clip-soft blur-3xl opacity-40 dark:opacity-20"
      />

      <div className="container gutter-x">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-card/80 px-3.5 py-1.5 shadow-soft backdrop-blur-md">
              <span className="flex size-5 items-center justify-center rounded-full bg-blaze text-xs font-bold text-blaze-ink shadow-blaze-sm">
                <RiFireFill className="size-3" />
              </span>
              <span className="font-mono text-xs font-semibold text-ink">
                REACT 19 MOTION ENGINE
              </span>
              <span className="h-3 w-px bg-line" />
              <span className="text-xs font-medium text-ink-soft">
                {presets.length} Presets · Zero Wrappers
              </span>
            </div>

            <h1 className="mt-6 text-h1 text-balance">
              Spread. <span className="text-blaze">Don&apos;t Wrap.</span>
              <br />
              <span className="text-ink-soft">Pure React Motion.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lead text-pretty text-ink-soft">
              Say goodbye to messy wrapper components polluting your DOM.{" "}
              <strong className="font-semibold text-ink">blaze-motion</strong>{" "}
              gives you {ELEMENT_COUNT} native animated HTML primitives and{" "}
              {presets.length} production presets you spread directly into your
              elements. You own{" "}
              <code className="rounded bg-paper-2 px-1.5 py-0.5 font-mono text-sm text-ink">
                config.ts
              </code>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button
                href="/components"
                size="lg"
                className="gap-2 shadow-blaze-sm"
              >
                <RiFlashlightFill className="size-4 text-blaze-ink" />
                Explore {presets.length} Presets
              </Button>
              <Button
                href="/components/fade-up"
                variant="outline"
                size="lg"
                className="gap-2"
              >
                Documentation
                <RiArrowRightUpLine className="size-4" />
              </Button>
            </div>

            <div className="mt-8">
              <p className="mb-2 font-mono text-xs text-ink-soft">
                <span aria-hidden="true">⚡</span> Add to your shadcn project in
                seconds:
              </p>
              <InstallCommand className="w-full max-w-2xl shadow-soft" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line/60 pt-6 text-xs text-ink-soft">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-green" />
                <span>Next.js 16 + App Router</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-blaze-2" />
                <span>Tailwind CSS v4 Native</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-clip" />
                <span>Auto Reduced Motion</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroInteractiveStudio />
          </div>
        </div>
      </div>
    </section>
  );
}
