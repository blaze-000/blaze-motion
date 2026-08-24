"use client";

import {
  RiArrowRightLine,
  RiFlaskFill,
  RiPlayFill,
  RiSparklingLine,
} from "@remixicon/react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Div,
  Li,
  type TargetPreset,
  Ul,
  type VariantPreset,
} from "@/lib/motion";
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
import {
  firstSentence,
  type PresetEntry,
  type PresetName,
  presets,
} from "@/lib/registry";
import { cn } from "@/lib/utils";

const presetByName = {
  blurIn,
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeUp,
  pulseGlow,
  slideDown,
  slideLeft,
  slideRight,
  slideUp,
  staggerChild,
  staggerParent,
  tiltHover,
  zoomIn,
  zoomOut,
} satisfies Record<PresetName, TargetPreset | VariantPreset>;

const LAB_CATEGORIES = [
  { id: "slides", name: "Directional Slides", badge: "Transform Only" },
  { id: "fades", name: "Fade Entrances", badge: "Opacity & Viewport" },
  { id: "scale-focus", name: "Scale & Cinematic Focus", badge: "Scale & Blur" },
  { id: "interactive", name: "Interactive & Glow", badge: "Tactile & Light" },
  { id: "sequence", name: "Sequenced Lists", badge: "Variants & Stagger" },
] as const;

type CategoryId = (typeof LAB_CATEGORIES)[number]["id"];

// A preset the engine gains is a type error here until it is filed under a category, so no
// preset can go missing from a section that claims to show every one of them.
const CATEGORY_BY_PRESET = {
  blurIn: "scale-focus",
  fadeDown: "fades",
  fadeLeft: "fades",
  fadeRight: "fades",
  fadeUp: "fades",
  pulseGlow: "interactive",
  slideDown: "slides",
  slideLeft: "slides",
  slideRight: "slides",
  slideUp: "slides",
  staggerChild: "sequence",
  staggerParent: "sequence",
  tiltHover: "interactive",
  zoomIn: "scale-focus",
  zoomOut: "scale-focus",
} satisfies Record<PresetName, CategoryId>;

const SEQUENCE_ITEMS = ["First item", "Second item", "Third item"];

function entriesIn(id: CategoryId) {
  return presets.filter((entry) => {
    const lead = entry.exports[0];
    return lead !== undefined && CATEGORY_BY_PRESET[lead] === id;
  });
}

function durationLabel(entry: PresetEntry) {
  const row = entry.transition.find((item) => item.key === "duration");
  return row ? `${row.value}s` : null;
}

function spreadSnippet(entry: PresetEntry) {
  const [lead, follower] = entry.exports;
  return follower
    ? `<Ul {...${lead}}><Li {...${follower}}>Item</Li></Ul>`
    : `<Section {...${lead}}>Your content</Section>`;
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
                "flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all",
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
                  <span className="font-mono text-xs font-semibold text-blaze-deep">
                    {durationLabel(entry)}
                  </span>
                </div>
                <p className="text-xs text-ink-soft line-clamp-2">
                  {firstSentence(entry.summary)}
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
  entry: PresetEntry;
  replayKey: number;
  onReplay: () => void;
}) {
  const [lead, follower] = entry.exports.map((name) => presetByName[name]);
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
            className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-clip-ink hover:underline"
          >
            Docs <RiArrowRightLine className="size-3.5" />
          </Link>
        </div>
      </div>

      <div className="relative my-6 flex min-h-56 items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/60 p-6">
        <AnimatePresence mode="wait">
          {follower ? (
            <Ul
              key={stageKey}
              {...(lead ?? {})}
              className="flex w-full max-w-sm flex-col gap-2.5"
            >
              {SEQUENCE_ITEMS.map((item) => (
                <Li
                  key={item}
                  {...follower}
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
              {...(lead ?? {})}
              className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-line bg-card p-6 shadow-soft"
            >
              <div className="flex size-10 items-center justify-center rounded-full bg-blaze text-blaze-ink shadow-blaze-sm">
                <RiSparklingLine className="size-5" />
              </div>
              <p className="font-display text-base font-bold text-ink">
                {entry.title} in Action
              </p>
              <p className="text-center text-xs text-ink-soft">
                {firstSentence(entry.summary)}
              </p>
            </Div>
          )}
        </AnimatePresence>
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
          <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap pr-4">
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
