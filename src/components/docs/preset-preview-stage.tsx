"use client";

import { RiRefreshLine, RiSparklingFill } from "@remixicon/react";
import { AnimatePresence, m } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { TargetPreset, VariantPreset } from "@/lib/motion";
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
import type { PresetEntry, PresetName } from "@/lib/registry";

const presetMap: Record<PresetName, TargetPreset | VariantPreset> = {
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
};

function toStageMotionProps(preset: TargetPreset | VariantPreset) {
  const { whileInView, viewport: _viewport, ...rest } = preset;
  return {
    ...rest,
    ...(whileInView !== undefined ? { animate: whileInView } : {}),
  };
}

export function PresetPreviewStage({ preset }: { preset: PresetEntry }) {
  const [replayKey, setReplayKey] = useState(0);

  const isStagger = preset.slug === "stagger";
  const exportName = preset.exports[0] ?? "fadeUp";
  const mainPreset = presetMap[exportName];
  const isInteractive =
    exportName === "tiltHover" || exportName === "pulseGlow";

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper-2/40 p-4 sm:p-6">
      {/* Replay action control */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 sm:pb-6">
        {isInteractive ? (
          <span className="inline-flex items-center rounded-full border border-line bg-card px-3 py-1 font-mono text-xs text-ink-soft">
            Hover or press card to preview
          </span>
        ) : (
          <span />
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setReplayKey((k) => k + 1)}
          className="min-h-10 gap-1.5 px-3 font-mono text-xs shadow-soft sm:min-h-9"
        >
          <RiRefreshLine className="size-3.5 text-blaze-2" />
          Replay Animation
        </Button>
      </div>

      <div className="relative z-10 flex w-full flex-1 items-center justify-center py-2 sm:py-6">
        <div className="flex w-full max-w-lg items-center justify-center">
          <AnimatePresence mode="wait">
            {isStagger ? (
              <m.ul
                key={`stagger-${replayKey}`}
                initial="hidden"
                animate="show"
                variants={{
                  hidden: staggerParent.variants.hidden ?? {},
                  show: staggerParent.variants.visible ?? {},
                }}
                className="grid w-full gap-3 sm:grid-cols-3"
              >
                {[
                  { title: "Zero Wrappers", subtitle: "Direct JSX Spread" },
                  { title: "Central config.ts", subtitle: "Consumer Owned" },
                  { title: "SSR & LCP Safe", subtitle: "Next.js 16 Ready" },
                ].map((item) => (
                  <m.li
                    key={item.title}
                    variants={{
                      hidden: staggerChild.variants.hidden ?? {},
                      show: staggerChild.variants.visible ?? {},
                    }}
                    className="flex flex-col gap-1 rounded-xl border border-line bg-card p-4 shadow-card"
                  >
                    <span className="flex size-7 items-center justify-center rounded-md bg-blaze text-xs font-bold text-blaze-ink shadow-blaze-sm">
                      <RiSparklingFill className="size-3.5" />
                    </span>
                    <p className="mt-2 font-display text-sm font-bold text-ink">
                      {item.title}
                    </p>
                    <p className="text-xs text-ink-soft">{item.subtitle}</p>
                  </m.li>
                ))}
              </m.ul>
            ) : (
              <m.div
                key={`${preset.slug}-${replayKey}`}
                {...toStageMotionProps(mainPreset)}
                className="group relative flex w-full flex-col gap-3 rounded-2xl border border-line bg-card p-6 shadow-card transition-shadow hover:shadow-float sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden
                    className="flex size-9 items-center justify-center rounded-xl bg-blaze text-sm font-bold text-blaze-ink shadow-blaze-sm"
                  >
                    ⚡
                  </span>
                  <span className="rounded bg-paper-2 px-2.5 py-0.5 font-mono text-xs font-semibold text-ink-soft">
                    {preset.title}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                  {preset.title} in Motion
                </h3>

                <p className="text-xs leading-relaxed text-ink-soft sm:text-sm">
                  {preset.summary}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line/60 pt-3 font-mono text-[11px] text-ink-soft">
                  <span>Spread Preset</span>
                  <span>·</span>
                  <span className="font-semibold text-blaze-text">
                    Zero Runtime Tax
                  </span>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
