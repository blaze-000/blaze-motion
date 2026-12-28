"use client";

import {
  RiArrowRightLine,
  RiFlaskFill,
  RiPlayFill,
  RiSparklingLine,
} from "@remixicon/react";
import Link from "next/link";
import { useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Div, duration, Li, type TargetPreset, Ul } from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";
import { fadeDown } from "@/lib/motion/presets/fade-down";
import { fadeLeft } from "@/lib/motion/presets/fade-left";
import { fadeRight } from "@/lib/motion/presets/fade-right";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { pulseGlow } from "@/lib/motion/presets/pulse-glow";
import { slideDown } from "@/lib/motion/presets/slide-down";
import { slideLeft } from "@/lib/motion/presets/slide-left";
import { slideRight } from "@/lib/motion/presets/slide-right";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";
import { tiltHover } from "@/lib/motion/presets/tilt-hover";
import { zoomIn } from "@/lib/motion/presets/zoom-in";
import { zoomOut } from "@/lib/motion/presets/zoom-out";
import { cn } from "@/lib/utils";

const LAB_CATEGORIES = [
  { id: "slides", name: "Directional Slides", badge: "Transform Only" },
  { id: "fades", name: "Fade Entrances", badge: "Opacity & Viewport" },
  { id: "scale-focus", name: "Scale & Cinematic Focus", badge: "Scale & Blur" },
  { id: "interactive", name: "Interactive & Glow", badge: "Tactile & Light" },
  { id: "sequence", name: "Sequenced Lists", badge: "Variants & Stagger" },
] as const;

type CategoryId = (typeof LAB_CATEGORIES)[number]["id"];

type LabTarget = {
  key: string;
  source: string;
  initial: string;
  inView: string;
};

type LabPresetEntry = {
  slug: string;
  title: string;
  summary: string;
  category: CategoryId;
  durationLabel: string;
  exports: [string] | [string, string];
  targets: LabTarget[];
} & ({ kind: "target"; preset: TargetPreset } | { kind: "stagger" });

const asRecord = (value: unknown) => (value ?? {}) as Record<string, unknown>;

function buildTargets(
  from: unknown,
  to: unknown,
  sources: Record<string, string>,
): LabTarget[] {
  const initial = asRecord(from);
  const target = asRecord(to);

  return Object.keys(initial).map((key) => ({
    key,
    source: sources[key] ?? key,
    initial: String(initial[key] ?? ""),
    inView: String(target[key] ?? ""),
  }));
}

function targetEntry(
  slug: string,
  title: string,
  category: CategoryId,
  summary: string,
  preset: TargetPreset,
  sources: Record<string, string>,
): LabPresetEntry {
  const durationSeconds = asRecord(preset.transition).duration;
  return {
    slug,
    title,
    summary,
    category,
    durationLabel:
      typeof durationSeconds === "number"
        ? `${durationSeconds}s`
        : `${duration.base}s`,
    exports: [title],
    targets: buildTargets(preset.initial, preset.whileInView, sources),
    kind: "target",
    preset,
  };
}

const LAB_PRESETS: LabPresetEntry[] = [
  targetEntry("fade-up", "fadeUp", "fades", "The headline entrance.", fadeUp, {
    opacity: "fade.from → fade.to",
    y: "travel.md → rest.y",
  }),
  targetEntry(
    "fade-down",
    "fadeDown",
    "fades",
    "Starts above its resting position and fades in on the way down, which reads well for panels that belong to something overhead.",
    fadeDown,
    { opacity: "fade.from → fade.to", y: "-travel.md → rest.y" },
  ),
  targetEntry(
    "fade-left",
    "fadeLeft",
    "fades",
    "Enters from the right and fades leftward into rest, suiting content that should read as arriving from off the right edge.",
    fadeLeft,
    { opacity: "fade.from → fade.to", x: "travel.md → rest.x" },
  ),
  targetEntry(
    "fade-right",
    "fadeRight",
    "fades",
    "The mirror of fadeLeft on the x axis: it starts to the left of rest and fades rightward into place.",
    fadeRight,
    { opacity: "fade.from → fade.to", x: "-travel.md → rest.x" },
  ),
  targetEntry(
    "slide-up",
    "slideUp",
    "slides",
    "Travels up into its resting position over a short offset, animating the y transform and nothing else.",
    slideUp,
    { y: "travel.sm → rest.y" },
  ),
  targetEntry(
    "slide-down",
    "slideDown",
    "slides",
    "Starts above its resting position and settles down into place, animating the y transform and nothing else.",
    slideDown,
    { y: "-travel.sm → rest.y" },
  ),
  targetEntry(
    "slide-left",
    "slideLeft",
    "slides",
    "Enters from the right and travels leftward into rest, animating the x transform and nothing else.",
    slideLeft,
    { x: "travel.sm → rest.x" },
  ),
  targetEntry(
    "slide-right",
    "slideRight",
    "slides",
    "Enters from the left and travels rightward into rest, animating the x transform and nothing else.",
    slideRight,
    { x: "-travel.sm → rest.x" },
  ),
  targetEntry(
    "zoom-in",
    "zoomIn",
    "scale-focus",
    "Scales up from slightly smaller than rest until it settles at full size, animating scale and nothing else.",
    zoomIn,
    { scale: "zoom.in → rest.scale" },
  ),
  targetEntry(
    "zoom-out",
    "zoomOut",
    "scale-focus",
    "Eases down from slightly larger than rest to full size, reading as a recede rather than a growth.",
    zoomOut,
    { scale: "zoom.out → rest.scale" },
  ),
  targetEntry(
    "blur-in",
    "blurIn",
    "scale-focus",
    "Resolves a blur filter to zero while fading in from transparent, so the content settles into focus instead of travelling from a direction.",
    blurIn,
    { opacity: "fade.from → fade.to", filter: "blur.from → blur.to" },
  ),
  targetEntry(
    "pulse-glow",
    "pulseGlow",
    "interactive",
    "Fades in and scales up from just under rest while a drop-shadow halo swells and pulses, then swells past full size on hover.",
    pulseGlow,
    {
      opacity: "fade.from → fade.to",
      scale: "zoom.in → rest.scale",
      filter: "glow.from → glow.to",
    },
  ),
  targetEntry(
    "tilt-hover",
    "tiltHover",
    "interactive",
    "Scales up into rest on entry, then tips a few degrees and swells past full size on hover, compressing to press scale on tap.",
    tiltHover,
    { scale: "zoom.in → rest.scale" },
  ),
  {
    slug: "stagger",
    title: "stagger",
    summary:
      "A pair that lands a list one item at a time: staggerParent times the sequence, staggerChild plays each item.",
    category: "sequence",
    durationLabel: `${duration.fast}s`,
    exports: ["staggerParent", "staggerChild"],
    targets: buildTargets(
      staggerChild.variants.hidden,
      staggerChild.variants.visible,
      { opacity: "fade.from → fade.to", y: "travel.sm → rest.y" },
    ),
    kind: "stagger",
  },
];

const SEQUENCE_ITEMS = ["First item", "Second item", "Third item"];

function entriesIn(id: CategoryId) {
  return LAB_PRESETS.filter((entry) => entry.category === id);
}

function spreadSnippet(entry: LabPresetEntry) {
  const [lead, follower] = entry.exports;
  return follower
    ? `<Ul {...${lead}}><Li {...${follower}}>Item</Li></Ul>`
    : `<Section {...${lead}}>Your content</Section>`;
}

// Drive preview animations directly with initial + animate (stripping whileInView and its
// -20% viewport margin) so Replay and tab switches never stall at opacity: 0 near the fold.
function toTargetPreviewProps(preset: TargetPreset) {
  const { whileInView, viewport: _viewport, ...restProps } = preset;
  return {
    ...restProps,
    animate: whileInView,
  };
}

export function PresetLaboratory() {
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [entryIndex, setEntryIndex] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const activeCategory = LAB_CATEGORIES[categoryIndex] ?? LAB_CATEGORIES[0];
  const categoryEntries = entriesIn(activeCategory.id);
  const activeEntry = categoryEntries[entryIndex] ?? categoryEntries[0];

  return (
    <section className="container gutter-x section-y">
      <div className="flex flex-col items-start gap-3">
        <Badge tone="blaze" className="gap-1.5 font-mono text-xs">
          <RiFlaskFill className="size-3.5 text-blaze-2" />
          INTERACTIVE LABORATORY
        </Badge>
        <h2 className="max-w-3xl text-h2 text-balance">
          Test every preset in the live sandbox.
        </h2>
        <p className="max-w-2xl text-lead text-pretty text-ink-soft">
          Click any preset to see its motion curve, inspect target properties,
          and copy the ready-to-spread JSX.
        </p>
      </div>

      <fieldset className="mt-10 flex flex-wrap gap-2">
        <legend className="sr-only">Preset categories</legend>
        {LAB_CATEGORIES.map((category, index) => {
          const isSelected = activeCategory.id === category.id;
          return (
            <button
              type="button"
              key={category.id}
              aria-pressed={isSelected}
              aria-controls="preset-lab-entries"
              onClick={() => {
                setCategoryIndex(index);
                setEntryIndex(0);
                setReplayKey((key) => key + 1);
              }}
              className={cn(
                "flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all sm:min-h-9",
                isSelected
                  ? "border-blaze-2 bg-card text-ink shadow-soft ring-2 ring-blaze-2/30"
                  : "border-line bg-paper-2/60 text-ink-soft hover:bg-card hover:text-ink",
              )}
            >
              <span>{category.name}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 font-mono text-xs",
                  isSelected
                    ? "bg-blaze text-blaze-ink"
                    : "bg-paper-2 text-ink-soft",
                )}
              >
                {category.badge}
              </span>
            </button>
          );
        })}
      </fieldset>

      <Tabs
        orientation="vertical"
        value={activeEntry?.slug ?? ""}
        onValueChange={(value) => {
          const next = categoryEntries.findIndex(
            (entry) => entry.slug === String(value),
          );
          if (next === -1) return;
          setEntryIndex(next);
          setReplayKey((key) => key + 1);
        }}
        className="mt-8 grid gap-6 lg:grid-cols-12"
      >
        <TabsList
          id="preset-lab-entries"
          aria-label={`${activeCategory.name} presets`}
          className="w-full gap-2.5 bg-transparent p-0 lg:col-span-4"
        >
          {categoryEntries.map((entry) => {
            const isSelected = activeEntry?.slug === entry.slug;
            return (
              <TabsTrigger
                key={entry.slug}
                value={entry.slug}
                className={cn(
                  "h-auto flex-initial flex-col items-start rounded-xl border-line bg-paper-2/40 p-4 text-left whitespace-normal text-ink-soft data-active:border-blaze-2 data-active:bg-card data-active:ring-1 data-active:ring-blaze-2/40 group-data-[variant=default]/tabs-list:data-active:shadow-card dark:data-active:border-blaze-2 dark:data-active:bg-card",
                  !isSelected && "hover:bg-card/70 hover:text-ink",
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-sm font-bold text-ink">
                    {entry.title}
                  </span>
                  <span className="font-mono text-xs font-semibold text-blaze-text">
                    {entry.durationLabel}
                  </span>
                </div>
                <p className="text-xs text-ink-soft line-clamp-2">
                  {entry.summary}
                </p>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {categoryEntries.map((entry) => (
          <TabsContent
            key={entry.slug}
            value={entry.slug}
            className="lg:col-span-8"
          >
            <SandboxCard
              entry={entry}
              replayKey={replayKey}
              onReplay={() => setReplayKey((key) => key + 1)}
            />
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}

function SandboxCard({
  entry,
  replayKey,
  onReplay,
}: {
  entry: LabPresetEntry;
  replayKey: number;
  onReplay: () => void;
}) {
  const stageKey = `${entry.slug}-${replayKey}`;
  const snippet = spreadSnippet(entry);

  return (
    <Card className="flex flex-col overflow-hidden p-6 shadow-card sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex items-center gap-2.5">
          <h3 className="font-mono text-base font-bold text-ink">
            {entry.title}
          </h3>
          <span className="rounded bg-paper-2 px-2 py-0.5 font-mono text-xs text-ink-soft">
            preset
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onReplay}
            className="gap-1.5 text-xs"
          >
            <RiPlayFill className="size-3.5 text-blaze-2" />
            Play Preset
          </Button>
          <Link
            href={`/components/${entry.slug}`}
            className="inline-flex min-h-10 items-center gap-1 font-mono text-xs font-semibold text-clip-ink hover:underline sm:min-h-8"
          >
            Docs <RiArrowRightLine className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="relative my-6 flex min-h-56 items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/60 p-6">
        {entry.kind === "stagger" ? (
          <Ul
            key={stageKey}
            initial="hidden"
            animate="visible"
            variants={staggerParent.variants}
            className="flex w-full max-w-sm flex-col gap-2.5"
          >
            {SEQUENCE_ITEMS.map((item) => (
              <Li
                key={item}
                variants={staggerChild.variants}
                className="flex items-center gap-3 rounded-xl border border-line bg-card p-3 shadow-soft"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blaze text-blaze-ink shadow-blaze-sm">
                  <RiSparklingLine className="size-4" />
                </span>
                <span className="font-mono text-xs font-semibold text-ink">
                  {item}
                </span>
              </Li>
            ))}
          </Ul>
        ) : (
          <Div
            key={stageKey}
            {...toTargetPreviewProps(entry.preset)}
            className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-line bg-card p-6 shadow-soft"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-blaze text-blaze-ink shadow-blaze-sm">
              <RiSparklingLine className="size-5" />
            </div>
            <p className="font-display text-base font-bold text-ink">
              {entry.title} in Action
            </p>
            <p className="text-center text-xs text-ink-soft">{entry.summary}</p>
          </Div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span className="font-bold text-ink">Interpolation Targets:</span>
          {entry.targets.map((target) => (
            <span
              key={target.key}
              className="rounded border border-line bg-paper px-2 py-0.5 text-ink-soft"
            >
              <strong className="text-ink">{target.key}:</strong>{" "}
              {target.source}{" "}
              <span className="text-ink-soft/80">
                ({target.initial} → {target.inView})
              </span>
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-line bg-paper-2 p-3 font-mono text-xs text-ink">
          {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable code snippet, WCAG 2.1.1 */}
          <code
            // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
            tabIndex={0}
            role="region"
            aria-label={`${entry.title} JSX snippet`}
            className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap pr-4"
          >
            {snippet}
          </code>
          <CopyButton
            value={snippet}
            label={`Copy the ${entry.title} snippet`}
            className="size-11 shrink-0 md:size-8"
          />
        </div>
      </div>
    </Card>
  );
}
