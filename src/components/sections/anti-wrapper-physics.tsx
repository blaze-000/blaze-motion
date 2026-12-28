"use client";

import { RiEqualizerLine } from "@remixicon/react";
import { m } from "motion/react";
import { useState } from "react";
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
import { duration, ease, travel } from "@/lib/motion";

export function AntiWrapperPhysics() {
  const [customTravel, setCustomTravel] = useState<number>(travel.md);
  const [customDuration, setCustomDuration] = useState<number>(duration.base);
  const [committedTravel, setCommittedTravel] = useState<number>(travel.md);
  const [committedDuration, setCommittedDuration] = useState<number>(
    duration.base,
  );
  const [replayKey, setReplayKey] = useState(0);

  return (
    <Card className="flex flex-col justify-between p-6 shadow-card sm:p-8 lg:col-span-5">
      <div>
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-clip text-sm text-clip-fill-ink shadow-clip-sm">
            <RiEqualizerLine className="size-4" />
          </span>
          <div>
            <h3 className="text-h3">Centralized config.ts</h3>
            <p className="text-xs text-ink-soft">
              One file controls site-wide physics
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-pretty text-ink-soft">
          Instead of scattering timing numbers across 50 files, every preset
          reads from your own{" "}
          <code className="rounded bg-paper-2 px-1 py-0.5 font-mono text-ink">
            config.ts
          </code>
          .
        </p>

        <div className="mt-6 space-y-4 rounded-xl border border-line bg-paper-2/60 p-4">
          <Slider
            value={customTravel}
            min={10}
            max={60}
            onValueChange={(next) =>
              setCustomTravel(
                Array.isArray(next) ? (next[0] ?? travel.md) : next,
              )
            }
            onValueCommitted={(next) => {
              const value = Array.isArray(next) ? (next[0] ?? travel.md) : next;
              setCommittedTravel(value);
              setReplayKey((prev) => prev + 1);
            }}
          >
            <div className="flex justify-between font-mono text-xs">
              <SliderLabel>travel.md:</SliderLabel>
              <SliderValue className="font-bold text-blaze-text">
                {() => `${customTravel}px`}
              </SliderValue>
            </div>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator />
                <SliderThumb aria-valuetext={`${customTravel} pixels`} />
              </SliderTrack>
            </SliderControl>
          </Slider>

          <Slider
            value={customDuration}
            min={0.2}
            max={1.2}
            step={0.05}
            onValueChange={(next) =>
              setCustomDuration(
                Array.isArray(next) ? (next[0] ?? duration.base) : next,
              )
            }
            onValueCommitted={(next) => {
              const value = Array.isArray(next)
                ? (next[0] ?? duration.base)
                : next;
              setCommittedDuration(value);
              setReplayKey((prev) => prev + 1);
            }}
          >
            <div className="flex justify-between font-mono text-xs">
              <SliderLabel>duration.base:</SliderLabel>
              <SliderValue className="font-bold text-clip-ink">
                {() => `${customDuration.toFixed(2)}s`}
              </SliderValue>
            </div>
            <SliderControl>
              <SliderTrack>
                <SliderIndicator className="bg-clip" />
                <SliderThumb
                  className="border-clip"
                  aria-valuetext={`${customDuration.toFixed(2)} seconds`}
                />
              </SliderTrack>
            </SliderControl>
          </Slider>

          <div className="flex h-20 items-center justify-center overflow-hidden rounded-lg border border-line bg-card">
            <m.div
              key={replayKey}
              initial={{ y: committedTravel, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: committedDuration, ease }}
              className="flex items-center gap-2 rounded-md bg-blaze px-4 py-2 text-xs font-bold text-blaze-ink shadow-blaze-sm"
            >
              <span>
                <span aria-hidden="true">🚀 </span>Live Physics Target
              </span>
            </m.div>
          </div>
        </div>
      </div>

      <div className="mt-5 text-right font-mono text-xs text-ink-soft">
        lib/motion/config.ts · 100% Yours
      </div>
    </Card>
  );
}
