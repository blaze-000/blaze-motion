import type { ReactNode } from "react";
import { CodeBlock } from "@/components/docs/code-block";
import { getConfigExcerpt } from "@/components/docs/snippets";
import { Separator } from "@/components/ui/separator";
import {
  Div,
  duration,
  ease,
  Li,
  staggerStep,
  travel,
  Ul,
  viewport,
} from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";
import { cn } from "@/lib/utils";

const STEPS = ["first", "second", "third"];

function Measure({
  tokenName,
  value,
  unit,
  className,
  children,
}: {
  tokenName: string;
  value: number;
  unit: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col", className)}>
      <p className="font-mono text-sm text-ink-soft">{tokenName}</p>
      <p className="mt-2 font-display text-h2">
        {value}
        <span className="ml-1 text-lead text-ink-soft">{unit}</span>
      </p>
      <div
        aria-hidden
        className="mt-5 flex flex-1 flex-col justify-center rounded-xl bg-paper-2 p-6"
      >
        {children}
      </div>
    </div>
  );
}

export async function ArgumentSection() {
  const config = await getConfigExcerpt(["duration", "travel", "staggerStep"]);

  return (
    <section className="container gutter-x section-y">
      <h2 className="max-w-2xl text-h2 text-balance">
        The numbers live in one file.
      </h2>
      <p className="mt-5 max-w-xl text-lead text-pretty text-ink-soft">
        Every entrance reads its numbers from the same file. Change the file,
        and every call site changes with it.
      </p>
      <div className="mt-12 flex flex-col gap-8">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="font-mono text-sm text-ink-soft">travel.md</p>
            <p className="mt-3 font-display text-h1">
              {travel.md}
              <span className="ml-1 text-h3 text-ink-soft">px</span>
            </p>
          </div>
          <div aria-hidden className="rounded-xl bg-paper-2 p-6">
            <div className="grid grid-cols-4">
              <Div
                {...fadeUp}
                className="relative col-start-2 size-10 rounded-sm bg-blaze"
              />
            </div>
            <div className="h-px w-full bg-line" />
            {/* the printed numeral, this height and the preset's amplitude are one expression:
                a Tailwind class here would transcribe the value instead of reading it */}
            <div style={{ height: travel.md }} className="grid grid-cols-4">
              <div className="col-start-2 flex items-center gap-2">
                <div className="h-full w-px bg-blaze-2" />
                <span className="font-mono text-xs text-ink-soft">
                  {travel.md}px
                </span>
              </div>
            </div>
            <div className="h-px w-full bg-line" />
          </div>
        </div>
        <Separator />
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <Measure
            tokenName="travel.sm"
            value={travel.sm}
            unit="px"
            className="lg:col-span-3"
          >
            <div className="grid grid-cols-4">
              <Div
                {...slideUp}
                className="relative col-start-2 size-10 rounded-sm bg-blaze"
              />
            </div>
            <div className="h-px w-full bg-line" />
            <div style={{ height: travel.sm }} className="grid grid-cols-4">
              <div className="col-start-2 flex items-center gap-2">
                <div className="h-full w-px bg-blaze-2" />
                <span className="font-mono text-xs text-ink-soft">
                  {travel.sm}px
                </span>
              </div>
            </div>
            <div className="h-px w-full bg-line" />
          </Measure>
          <Measure
            tokenName="duration.base"
            value={duration.base}
            unit="s"
            className="lg:col-span-4"
          >
            <div className="h-px w-full bg-line">
              <Div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={viewport}
                transition={{ duration: duration.base, ease }}
                className="h-full w-full origin-left bg-blaze-2"
              />
            </div>
          </Measure>
          <Measure
            tokenName="staggerStep"
            value={staggerStep}
            unit="s"
            className="lg:col-span-5"
          >
            <Ul {...staggerParent} className="flex justify-center gap-4">
              {STEPS.map((step) => (
                <Li
                  key={step}
                  {...staggerChild}
                  className="size-10 rounded-sm bg-blaze"
                />
              ))}
            </Ul>
            <div className="mt-3 flex justify-center gap-4">
              {STEPS.map((step) => (
                <span key={step} className="flex w-10 justify-center">
                  <span className="h-3 w-px bg-line" />
                </span>
              ))}
            </div>
          </Measure>
        </div>
        <Separator />
        <CodeBlock code={config} className="border-transparent" />
      </div>
    </section>
  );
}
