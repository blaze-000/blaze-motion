"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import {
  RiCheckLine,
  RiCodeSSlashLine,
  RiDownloadLine,
  RiEqualizerLine,
  RiErrorWarningLine,
  RiFileCopyLine,
  RiPlayFill,
  RiRefreshLine,
  RiSparklingFill,
} from "@remixicon/react";
import { m } from "motion/react";
import { useDeferredValue, useEffect, useId, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/components/ui/slider";
import {
  blur,
  duration,
  ease,
  fade,
  rest,
  staggerStep,
  travel,
  zoom,
} from "@/lib/motion";
import * as engineConfig from "@/lib/motion/config";
import { cn } from "@/lib/utils";

type CubicBezier = [number, number, number, number];

type CopyState = "idle" | "copied" | "failed";

const EASING_PRESETS: { name: string; value: CubicBezier; desc: string }[] = [
  {
    name: "Blaze Snappy (Default)",
    value: ease,
    desc: "Swift arrival with gentle, natural landing deceleration",
  },
  {
    name: "Smooth Fluid",
    value: [0.25, 1, 0.5, 1],
    desc: "Silky continuous deceleration curve for editorial content",
  },
  {
    name: "Punchy Dynamic",
    value: [0.34, 1.3, 0.64, 1],
    desc: "Slight spring overshoot for high-energy buttons and badges",
  },
  {
    name: "Standard EaseOut",
    value: [0.0, 0.0, 0.2, 1],
    desc: "Clean industry standard ease-out curve",
  },
];

type StudioConfig = {
  durationFast: number;
  durationBase: number;
  travelSm: number;
  travelMd: number;
  stagger: number;
  zoomInScale: number;
  zoomOutScale: number;
  blurFrom: number;
  curve: CubicBezier;
};

const DEFAULT_CONFIG: StudioConfig = {
  durationFast: duration.fast,
  durationBase: duration.base,
  travelSm: travel.sm,
  travelMd: travel.md,
  stagger: staggerStep,
  zoomInScale: zoom.in,
  zoomOutScale: zoom.out,
  blurFrom: blur.from,
  curve: ease,
};

const CONFIG_EMIT_ORDER: string[] = [
  "duration",
  "travel",
  "staggerStep",
  "ease",
  "fade",
  "zoom",
  "pressScale",
  "tiltAngle",
  "blur",
  "glow",
  "pulseRepeat",
  "rest",
  "viewport",
];

const CONFIG_ANNOTATION: Record<string, string> = {
  ease: ": CubicBezier",
  viewport: ": ViewportOptions",
};

const CONFIG_NOTE: Record<string, string> = {
  pulseRepeat: `// A finite count, not Infinity: the halo is a \`filter\`, and motion only cuts POSITIONAL keys
// short under a reduced-motion preference — a looping glow would run forever with no escape.`,
  viewport: `// \`amount\` must be "some", never a number — a numeric threshold leaves a taller-than-viewport
// element stuck at its initial state forever.`,
};

const CONFIG_PREAMBLE = `// Yours. Every number lives here, and the update command ships every other file in this
// folder but never this one — new values arrive as a diff to paste, not as an overwrite.

import type { ViewportOptions } from "motion/react";

type CubicBezier = [number, number, number, number];`;

// Biome's print width: wrapping where biome would means the pasted file is already formatted.
const PRINT_WIDTH = 80;

function configLiteral(value: unknown): string {
  if (typeof value === "number") return String(Number(value.toFixed(4)));
  if (Array.isArray(value))
    return `[${value.map((item) => configLiteral(item)).join(", ")}]`;
  if (value !== null && typeof value === "object")
    return `{ ${configEntries(value)
      .map(([key, member]) => `${key}: ${configLiteral(member)}`)
      .join(", ")} }`;
  return JSON.stringify(value);
}

function configEntries(value: object): [string, unknown][] {
  return Object.entries(value as Record<string, unknown>);
}

function configStatement(name: string, value: unknown): string {
  const annotation = CONFIG_ANNOTATION[name] ?? "";
  const isRecord =
    value !== null && typeof value === "object" && !Array.isArray(value);
  const head = `export const ${name}${annotation} = `;
  const tail = isRecord && !annotation ? " as const;" : ";";
  const inline = `${head}${configLiteral(value)}${tail}`;
  if (!isRecord || inline.length <= PRINT_WIDTH) return inline;
  const body = configEntries(value)
    .map(([key, member]) => `  ${key}: ${configLiteral(member)},`)
    .join("\n");
  return `${head}{\n${body}\n}${tail}`;
}

function PhysicsSlider({
  label,
  readout,
  readoutClassName,
  unit,
  value,
  min,
  max,
  step,
  tone = "blaze",
  onValueChange,
  onValueCommitted,
}: {
  label: string;
  readout: string;
  readoutClassName?: string;
  unit?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  tone?: "blaze" | "clip";
  onValueChange: (value: number) => void;
  onValueCommitted?: (value: number) => void;
}) {
  const valueText = unit ? `${Number(value.toFixed(2))} ${unit}` : readout;

  return (
    <Slider
      value={value}
      min={min}
      max={max}
      step={step}
      onValueChange={(next) =>
        onValueChange(Array.isArray(next) ? (next[0] ?? value) : next)
      }
      onValueCommitted={(next) =>
        onValueCommitted?.(Array.isArray(next) ? (next[0] ?? value) : next)
      }
    >
      <div className="flex justify-between font-mono text-xs">
        <SliderLabel>{label}</SliderLabel>
        <SliderValue className={cn("font-bold", readoutClassName)}>
          {() => readout}
        </SliderValue>
      </div>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator className={cn(tone === "clip" && "bg-clip")} />
          <SliderThumb
            aria-valuetext={valueText}
            className={cn(tone === "clip" && "border-clip")}
          />
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}

export function ConfigStudio() {
  const easingHeadingId = useId();
  const [durationFast, setDurationFast] = useState(DEFAULT_CONFIG.durationFast);
  const [durationBase, setDurationBase] = useState(DEFAULT_CONFIG.durationBase);
  const [travelSm, setTravelSm] = useState(DEFAULT_CONFIG.travelSm);
  const [travelMd, setTravelMd] = useState(DEFAULT_CONFIG.travelMd);
  const [stagger, setStagger] = useState(DEFAULT_CONFIG.stagger);
  const [zoomInScale, setZoomInScale] = useState(DEFAULT_CONFIG.zoomInScale);
  const [zoomOutScale, setZoomOutScale] = useState(DEFAULT_CONFIG.zoomOutScale);
  const [blurFrom, setBlurFrom] = useState(DEFAULT_CONFIG.blurFrom);
  const [curve, setCurve] = useState<CubicBezier>(DEFAULT_CONFIG.curve);
  const [replayKey, setReplayKey] = useState(0);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const isDirty =
    durationFast !== DEFAULT_CONFIG.durationFast ||
    durationBase !== DEFAULT_CONFIG.durationBase ||
    travelSm !== DEFAULT_CONFIG.travelSm ||
    travelMd !== DEFAULT_CONFIG.travelMd ||
    stagger !== DEFAULT_CONFIG.stagger ||
    zoomInScale !== DEFAULT_CONFIG.zoomInScale ||
    zoomOutScale !== DEFAULT_CONFIG.zoomOutScale ||
    blurFrom !== DEFAULT_CONFIG.blurFrom ||
    curve.some((value, index) => value !== DEFAULT_CONFIG.curve[index]);

  const commitReplay = () => setReplayKey((k) => k + 1);

  const resetDefaults = () => {
    setDurationFast(DEFAULT_CONFIG.durationFast);
    setDurationBase(DEFAULT_CONFIG.durationBase);
    setTravelSm(DEFAULT_CONFIG.travelSm);
    setTravelMd(DEFAULT_CONFIG.travelMd);
    setStagger(DEFAULT_CONFIG.stagger);
    setZoomInScale(DEFAULT_CONFIG.zoomInScale);
    setZoomOutScale(DEFAULT_CONFIG.zoomOutScale);
    setBlurFrom(DEFAULT_CONFIG.blurFrom);
    setCurve(DEFAULT_CONFIG.curve);
    setReplayKey((k) => k + 1);
  };

  const generatedCode = useMemo(() => {
    const values: Record<string, unknown> = {
      ...engineConfig,
      duration: { ...duration, fast: durationFast, base: durationBase },
      travel: { ...travel, sm: travelSm, md: travelMd },
      staggerStep: stagger,
      ease: curve,
      zoom: { ...zoom, in: zoomInScale, out: zoomOutScale },
      blur: { ...blur, from: blurFrom },
    };
    const body = CONFIG_EMIT_ORDER.map((name) => {
      const note = CONFIG_NOTE[name];
      const statement = configStatement(name, values[name]);
      return note ? `${note}\n${statement}` : statement;
    }).join("\n\n");
    return `${CONFIG_PREAMBLE}\n\n${body}\n`;
  }, [
    durationFast,
    durationBase,
    travelSm,
    travelMd,
    stagger,
    zoomInScale,
    zoomOutScale,
    blurFrom,
    curve,
  ]);

  const deferredGeneratedCode = useDeferredValue(generatedCode);

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = setTimeout(() => setCopyState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function handleCopy() {
    try {
      // Throws on an insecure origin (clipboard is undefined) and on a denied permission.
      await navigator.clipboard.writeText(generatedCode);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  function handleDownload() {
    const blob = new Blob([generatedCode], {
      type: "text/typescript;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "config.ts";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const curvePath = useMemo(() => {
    const [p1, p2, p3, p4] = curve;
    const startX = 20;
    const startY = 120;
    const endX = 180;
    const endY = 20;
    const cp1X = startX + (endX - startX) * p1;
    const cp1Y = startY - (startY - endY) * p2;
    const cp2X = startX + (endX - startX) * p3;
    const cp2Y = startY - (startY - endY) * p4;
    return `M ${startX},${startY} C ${cp1X},${cp1Y} ${cp2X},${cp2Y} ${endX},${endY}`;
  }, [curve]);

  return (
    <div className="space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-8">
        <div>
          <Badge tone="blaze" className="gap-1.5 font-mono text-xs">
            <RiEqualizerLine className="size-3.5 text-blaze-2" />
            VISUAL PHYSICS TUNER
          </Badge>
          <h1 className="mt-3 text-h1 text-balance">
            config.ts Generator & Studio
          </h1>
          <p className="mt-2 max-w-2xl text-lead text-pretty text-ink-soft">
            Customize timing curves, displacement travel, and scale factors. See
            your physics animate in real time and copy the generated config into
            your repo.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={!isDirty}
            onClick={resetDefaults}
            className="min-h-10 gap-1.5 text-xs sm:min-h-9"
          >
            <RiRefreshLine className="size-3.5" />
            Reset Defaults
          </Button>
          <Button
            size="sm"
            onClick={() => setReplayKey((k) => k + 1)}
            className="min-h-10 gap-1.5 shadow-blaze-sm sm:min-h-9"
          >
            <RiPlayFill className="size-3.5 text-blaze-ink" />
            Test Live Physics
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between gap-2">
              <h2
                id={easingHeadingId}
                className="font-display text-sm font-bold text-ink"
              >
                1. Easing Curve (cubic-bezier)
              </h2>
              <span className="font-mono text-xs font-semibold text-blaze-text">
                [{curve.join(", ")}]
              </span>
            </div>

            <div className="mt-4 flex items-center justify-center rounded-xl border border-line bg-paper-2/60 p-3">
              <svg
                viewBox="0 0 200 140"
                className="h-28 w-full max-w-50 overflow-visible"
                aria-hidden="true"
              >
                <line
                  x1="20"
                  y1="20"
                  x2="180"
                  y2="20"
                  stroke="var(--color-line)"
                  strokeDasharray="4 4"
                />
                <line
                  x1="20"
                  y1="120"
                  x2="180"
                  y2="120"
                  stroke="var(--color-line)"
                  strokeDasharray="4 4"
                />
                <line
                  x1="20"
                  y1="20"
                  x2="180"
                  y2="120"
                  stroke="var(--color-line)"
                  strokeWidth="1"
                />

                <path
                  d={curvePath}
                  fill="none"
                  stroke="var(--color-blaze-2)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                <circle cx="20" cy="120" r="4" fill="var(--color-ink)" />
                <circle cx="180" cy="20" r="4" fill="var(--color-blaze-1)" />
              </svg>
            </div>

            <RadioGroup
              aria-labelledby={easingHeadingId}
              value={curve.join(", ")}
              onValueChange={(value) => {
                const preset = EASING_PRESETS.find(
                  (item) => item.value.join(", ") === value,
                );
                if (!preset) return;
                setCurve(preset.value);
                setReplayKey((k) => k + 1);
              }}
              className="mt-4 grid gap-2"
            >
              {EASING_PRESETS.map((preset) => (
                <Radio.Root
                  key={preset.name}
                  value={preset.value.join(", ")}
                  className="flex flex-col rounded-lg border border-line bg-paper-2/40 p-3 text-left text-ink-soft transition-all hover:bg-paper-2 hover:text-ink data-checked:border-blaze-2 data-checked:bg-paper data-checked:text-ink data-checked:ring-1 data-checked:ring-blaze-2/40"
                >
                  <span className="font-display text-xs font-bold text-ink">
                    {preset.name}
                  </span>
                  <span className="mt-0.5 text-xs text-ink-soft">
                    {preset.desc}
                  </span>
                </Radio.Root>
              ))}
            </RadioGroup>
          </Card>

          <Card className="space-y-5 p-6 shadow-card">
            <h2 className="font-display text-sm font-bold text-ink">
              2. Duration & Travel Distance
            </h2>

            <PhysicsSlider
              label="duration.base:"
              readout={`${durationBase.toFixed(2)}s`}
              readoutClassName="text-blaze-text"
              unit="seconds"
              value={durationBase}
              min={0.2}
              max={1.5}
              step={0.05}
              onValueChange={setDurationBase}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="duration.fast:"
              readout={`${durationFast.toFixed(2)}s`}
              readoutClassName="text-clip-ink"
              unit="seconds"
              tone="clip"
              value={durationFast}
              min={0.1}
              max={0.8}
              step={0.05}
              onValueChange={setDurationFast}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="travel.md (Fades):"
              readout={`${travelMd}px`}
              readoutClassName="text-ink"
              unit="px"
              value={travelMd}
              min={10}
              max={80}
              onValueChange={setTravelMd}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="travel.sm (Slides):"
              readout={`${travelSm}px`}
              readoutClassName="text-ink"
              unit="px"
              value={travelSm}
              min={4}
              max={40}
              onValueChange={setTravelSm}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="staggerStep (List delay):"
              readout={`${stagger.toFixed(2)}s`}
              readoutClassName="text-ink"
              unit="seconds"
              value={stagger}
              min={0.02}
              max={0.2}
              step={0.01}
              onValueChange={setStagger}
              onValueCommitted={commitReplay}
            />
          </Card>

          <Card className="space-y-5 p-6 shadow-card">
            <h2 className="font-display text-sm font-bold text-ink">
              3. Zoom & Blur Factors
            </h2>

            <PhysicsSlider
              label="zoom.in:"
              readout={`${zoomInScale.toFixed(2)}x`}
              readoutClassName="text-ink"
              unit="scale"
              value={zoomInScale}
              min={0.75}
              max={0.98}
              step={0.01}
              onValueChange={setZoomInScale}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="zoom.out:"
              readout={`${zoomOutScale.toFixed(2)}x`}
              readoutClassName="text-ink"
              unit="scale"
              value={zoomOutScale}
              min={1.02}
              max={1.25}
              step={0.01}
              onValueChange={setZoomOutScale}
              onValueCommitted={commitReplay}
            />

            <PhysicsSlider
              label="blur.from:"
              readout={`${blurFrom}px`}
              readoutClassName="text-ink"
              unit="px"
              value={blurFrom}
              min={4}
              max={24}
              onValueChange={setBlurFrom}
              onValueCommitted={commitReplay}
            />
          </Card>
        </div>

        <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-7 lg:self-start">
          <Card className="p-6 shadow-card sm:p-8">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
              <div className="flex items-center gap-2">
                <span className="size-2 animate-pulse rounded-full bg-green" />
                <h2 className="font-display text-base font-bold text-ink">
                  Live Physics Sandbox
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReplayKey((k) => k + 1)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-line bg-paper-2 px-3 py-1 font-mono text-xs text-ink hover:bg-card sm:min-h-9"
              >
                <RiRefreshLine className="size-3.5 text-blaze-2" />
                Re-trigger
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/50 p-4">
                <span className="absolute top-2.5 left-3 font-mono text-xs text-ink-soft">
                  slideUp (travel.sm={travelSm}px)
                </span>
                <m.div
                  key={`slide-${replayKey}`}
                  initial={{ y: travelSm }}
                  animate={{ y: rest.y }}
                  transition={{ duration: durationBase, ease: curve }}
                  className="flex items-center gap-2 rounded-lg bg-card p-3 shadow-soft"
                >
                  <span
                    aria-hidden
                    className="flex size-7 items-center justify-center rounded bg-blaze text-xs text-blaze-ink"
                  >
                    ⚡
                  </span>
                  <span className="font-display text-xs font-bold text-ink">
                    Slide Up Safe
                  </span>
                </m.div>
              </div>

              <div className="relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/50 p-4">
                <span className="absolute top-2.5 left-3 font-mono text-xs text-ink-soft">
                  fadeUp (travel.md={travelMd}px)
                </span>
                <m.div
                  key={`fade-${replayKey}`}
                  initial={{ opacity: fade.from, y: travelMd }}
                  animate={{ opacity: fade.to, y: rest.y }}
                  transition={{ duration: durationBase, ease: curve }}
                  className="flex items-center gap-2 rounded-lg bg-card p-3 shadow-soft"
                >
                  <span
                    aria-hidden
                    className="flex size-7 items-center justify-center rounded bg-blaze text-xs text-blaze-ink"
                  >
                    🔥
                  </span>
                  <span className="font-display text-xs font-bold text-ink">
                    Fade Up Entrance
                  </span>
                </m.div>
              </div>

              <div className="relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/50 p-4">
                <span className="absolute top-2.5 left-3 font-mono text-xs text-ink-soft">
                  zoomIn ({zoomInScale.toFixed(2)}x → 1x)
                </span>
                <m.div
                  key={`zoom-${replayKey}`}
                  initial={{ scale: zoomInScale }}
                  animate={{ scale: rest.scale }}
                  transition={{ duration: durationBase, ease: curve }}
                  className="flex items-center gap-2 rounded-lg bg-card p-3 shadow-soft"
                >
                  <span
                    aria-hidden
                    className="flex size-7 items-center justify-center rounded bg-clip text-xs text-clip-fill-ink"
                  >
                    🎯
                  </span>
                  <span className="font-display text-xs font-bold text-ink">
                    Zoom In Spring
                  </span>
                </m.div>
              </div>

              <div className="relative flex h-40 flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-paper-2/50 p-4">
                <span className="absolute top-2.5 left-3 font-mono text-xs text-ink-soft">
                  blurIn ({blurFrom}px → 0px)
                </span>
                <m.div
                  key={`blur-${replayKey}`}
                  initial={{
                    opacity: fade.from,
                    filter: `blur(${blurFrom}px)`,
                  }}
                  animate={{
                    opacity: fade.to,
                    filter: `blur(${blur.to}px)`,
                  }}
                  transition={{ duration: durationBase, ease: curve }}
                  className="flex items-center gap-2 rounded-lg bg-card p-3 shadow-soft"
                >
                  <span
                    aria-hidden
                    className="flex size-7 items-center justify-center rounded bg-green text-xs text-green-fill-ink"
                  >
                    ✨
                  </span>
                  <span className="font-display text-xs font-bold text-ink">
                    Blur In Focus
                  </span>
                </m.div>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-line bg-paper-2/50 p-4">
              <p className="mb-2 font-mono text-xs text-ink-soft">
                stagger sequence ({stagger.toFixed(2)}s delay per child):
              </p>
              <m.div
                key={`stagger-${replayKey}`}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: stagger } },
                }}
                className="flex flex-wrap gap-2"
              >
                {[1, 2, 3, 4, 5].map((item) => (
                  <m.div
                    key={item}
                    variants={{
                      hidden: { opacity: fade.from, y: travelSm },
                      visible: {
                        opacity: fade.to,
                        y: rest.y,
                        transition: { duration: durationFast, ease: curve },
                      },
                    }}
                    className="rounded bg-card px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow-sm"
                  >
                    Item 0{item}
                  </m.div>
                ))}
              </m.div>
            </div>
          </Card>

          <Card className="overflow-hidden p-6 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-2">
                <RiCodeSSlashLine className="size-4 text-blaze-2" />
                <span className="font-mono text-sm font-bold text-ink">
                  lib/motion/config.ts
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDownload}
                  className="min-h-10 gap-1.5 px-3 text-xs sm:min-h-9"
                >
                  <RiDownloadLine className="size-3.5" />
                  Download config.ts
                </Button>
                <Button
                  size="sm"
                  onClick={handleCopy}
                  className="min-h-10 gap-1.5 px-3 text-xs shadow-blaze-sm sm:min-h-9"
                >
                  {copyState === "idle" && (
                    <>
                      <RiFileCopyLine className="size-3.5 text-blaze-ink" />
                      Copy config.ts
                    </>
                  )}
                  {copyState === "copied" && (
                    <>
                      <RiCheckLine className="size-3.5 text-blaze-ink" />
                      Copied to Clipboard!
                    </>
                  )}
                  {copyState === "failed" && (
                    <>
                      <RiErrorWarningLine className="size-3.5 text-blaze-ink" />
                      Copy failed — select and copy manually
                    </>
                  )}
                </Button>
              </div>
              <span aria-live="polite" className="sr-only">
                {copyState === "copied"
                  ? "Copied config.ts to clipboard"
                  : copyState === "failed"
                    ? "Could not copy to clipboard"
                    : ""}
              </span>
            </div>

            <div className="relative mt-4 overflow-hidden rounded-xl border border-line bg-paper-2 p-4 font-mono text-xs text-ink shadow-inner">
              <section
                aria-label="Generated config.ts"
                // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable overflow-auto region must be keyboard-focusable (WCAG 2.1.1)
                tabIndex={0}
                className="max-h-95 overflow-x-auto overflow-y-auto pr-4 leading-relaxed"
              >
                <pre>
                  <code>{deferredGeneratedCode}</code>
                </pre>
              </section>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-ink-soft">
              <span>Paste directly into your repository</span>
              <span className="inline-flex items-center gap-1 font-semibold text-green-ink">
                <RiSparklingFill className="size-3.5" />
                100% Type Safe
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
