"use client";

import { RiCheckLine, RiRefreshLine, RiSparklingFill } from "@remixicon/react";
import { m } from "motion/react";
import { useState } from "react";
import { MotionMascot } from "@/components/brand/motion-mascot";
import { CopyButton } from "@/components/docs/copy-button";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blur, rest, type TargetPreset, zoom } from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { slideLeft } from "@/lib/motion/presets/slide-left";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { zoomIn } from "@/lib/motion/presets/zoom-in";

type PresetOption = {
  id: string;
  name: string;
  badge: string;
  description: string;
  icon: string;
  jsxSnippet: string;
  preset: TargetPreset;
};

const PRESET_OPTIONS: [PresetOption, ...PresetOption[]] = [
  {
    id: "slide-up",
    name: "slideUp",
    badge: "Above Fold Safe",
    description: "Transforms Y axis with zero opacity shift for optimal LCP",
    icon: "⚡",
    jsxSnippet: '<H2 {...slideUp} className="text-h2">Next Gen Motion</H2>',
    preset: slideUp,
  },
  {
    id: "fade-up",
    name: "fadeUp",
    badge: "Smooth Viewport",
    description:
      "Classic entrance with vertical travel and progressive opacity",
    icon: "🔥",
    jsxSnippet:
      '<Div {...fadeUp} className="rounded-xl bg-card p-6">Content</Div>',
    preset: fadeUp,
  },
  {
    id: "blur-in",
    name: "blurIn",
    badge: "Cinematic Focus",
    description: `Focuses filter from blur(${blur.from}px) into crystal-clear view`,
    icon: "✨",
    jsxSnippet:
      '<Span {...blurIn} className="font-bold text-blaze">Crystal Clear</Span>',
    preset: blurIn,
  },
  {
    id: "zoom-in",
    name: "zoomIn",
    badge: "Punchy Accent",
    description: `Scales from ${zoom.in}x to ${rest.scale.toFixed(1)}x with smooth spring easing`,
    icon: "🎯",
    jsxSnippet: '<Button {...zoomIn} size="lg">Get Started</Button>',
    preset: zoomIn,
  },
  {
    id: "slide-left",
    name: "slideLeft",
    badge: "Horizontal Arrive",
    description: "Glides horizontally from right into resting place",
    icon: "🌊",
    jsxSnippet:
      '<Section {...slideLeft} className="grid grid-cols-2">Grid</Section>',
    preset: slideLeft,
  },
];

const DEFAULT_PRESET = PRESET_OPTIONS[0];

export function HeroInteractiveStudio() {
  const [activeId, setActiveId] = useState(DEFAULT_PRESET.id);
  const [replayKey, setReplayKey] = useState(0);

  const activePreset =
    PRESET_OPTIONS.find((preset) => preset.id === activeId) ?? DEFAULT_PRESET;

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-blaze-tint blur-2xl opacity-60 dark:opacity-30"
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-float">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper-2/70 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <div aria-hidden="true" className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-blaze-2/80" />
              <span className="size-3 rounded-full bg-blaze-1/80" />
              <span className="size-3 rounded-full bg-clip/80" />
            </div>
            <span className="ml-2 font-mono text-xs font-semibold text-ink-soft">
              playground.tsx · live preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReplay}
              className="h-8 gap-1.5 px-2.5 text-xs text-ink hover:bg-paper"
            >
              <RiRefreshLine className="size-3.5" />
              Replay
            </Button>
            <span className="inline-flex items-center gap-1 rounded-sm bg-blaze-tint px-2 py-0.5 font-mono text-xs font-bold text-blaze-text">
              <RiSparklingFill className="size-3" />
              {activePreset.badge}
            </span>
          </div>
        </div>

        <Tabs
          value={activeId}
          onValueChange={(value) => {
            setActiveId(String(value));
            setReplayKey((prev) => prev + 1);
          }}
          className="flex-col gap-0"
        >
          <TabsList className="no-scrollbar flex w-full gap-1 overflow-x-auto rounded-none border-b border-line bg-paper-2/40 p-1.5 md:group-data-horizontal/tabs:h-auto">
            {PRESET_OPTIONS.map((preset) => (
              <TabsTrigger
                key={preset.id}
                value={preset.id}
                className="flex-1 gap-1.5 rounded-lg border-0 px-3 py-2 text-xs font-semibold text-ink-soft hover:bg-paper-2 hover:text-ink data-active:bg-card data-active:text-ink data-active:ring-1 data-active:ring-line md:h-auto dark:text-ink-soft dark:hover:text-ink dark:data-active:border-transparent dark:data-active:bg-card dark:data-active:text-ink"
              >
                <span aria-hidden="true">{preset.icon}</span>
                <span>{preset.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {PRESET_OPTIONS.map((option) => (
            <TabsContent
              key={option.id}
              value={option.id}
              className="relative flex min-h-56 flex-col items-center justify-center overflow-hidden bg-paper/60 p-6 sm:min-h-64 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-line)_1px,transparent_1px)] [background-size:--spacing(4.5)_--spacing(4.5)] opacity-60"
              />

              <m.div
                key={replayKey}
                initial={replayKey === 0 ? false : option.preset.initial}
                animate={option.preset.whileInView}
                transition={option.preset.transition}
                className="relative z-10 flex w-full max-w-sm flex-col items-center gap-4 text-center"
              >
                <div className="group relative w-full rounded-2xl border border-line bg-card p-5 shadow-card transition-shadow hover:shadow-card-hover sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex size-8 items-center justify-center rounded-lg bg-blaze text-sm font-bold text-blaze-ink shadow-blaze-sm"
                      >
                        {option.icon}
                      </span>
                      <div className="text-left">
                        <p className="font-display text-sm font-bold text-ink">
                          {option.name}
                        </p>
                        <p className="text-xs text-ink-soft">Spread Preset</p>
                      </div>
                    </div>
                    <MotionMascot width={52} className="h-auto w-12" />
                  </div>

                  <p className="mt-4 text-left text-xs leading-relaxed text-ink-soft">
                    {option.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3 text-xs">
                    <span className="font-mono text-ink-soft">
                      duration: {option.preset.transition.duration}s
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-green-ink">
                      <RiCheckLine className="size-3.5" />
                      Zero Wrapper
                    </span>
                  </div>
                </div>
              </m.div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="flex items-center justify-between gap-3 border-t border-line bg-paper-2 px-4 py-3 sm:px-5">
          {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable code snippet, WCAG 2.1.1 */}
          <div
            // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
            tabIndex={0}
            role="region"
            aria-label={`${activePreset.name} JSX snippet`}
            className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-xs whitespace-nowrap text-ink"
          >
            <code>{activePreset.jsxSnippet}</code>
          </div>
          <CopyButton
            value={activePreset.jsxSnippet}
            label="Copy JSX snippet"
            className="shrink-0 rounded-lg border-line bg-card hover:bg-paper hover:text-ink md:size-8"
          />
        </div>
      </div>
    </div>
  );
}
