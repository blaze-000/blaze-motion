import type { ReactNode } from "react";
import { MotionMascot } from "@/components/brand/motion-mascot";
import { CodeBlock } from "@/components/docs/code-block";
import { fadeUpSnippet, providerSnippet } from "@/components/docs/snippets";
import { InstallCommand } from "@/components/sections/install-command";
import { Card } from "@/components/ui/card";
import { Div } from "@/lib/motion";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";

function Step({
  index,
  title,
  summary,
  connected,
  children,
}: {
  index: number;
  title: string;
  summary: string;
  connected?: boolean;
  children: ReactNode;
}) {
  return (
    <li className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6 lg:grid-cols-[auto_minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-10">
      <div className="flex flex-col items-center">
        <span className="flex size-9 items-center justify-center rounded-sm bg-blaze-tint font-display text-base font-bold text-ink">
          {index}
        </span>
        {connected ? (
          <span
            aria-hidden
            className="-mb-10 hidden w-px flex-1 bg-line lg:block"
          />
        ) : null}
      </div>
      <div className="min-w-0 sm:col-start-2">
        <h3 className="text-h3">{title}</h3>
        <p className="mt-3 max-w-xl text-pretty text-ink-soft">{summary}</p>
      </div>
      <div className="min-w-0 sm:col-start-2 lg:col-start-3 lg:row-start-1">
        {children}
      </div>
    </li>
  );
}

export function InstallSection() {
  return (
    <section className="container gutter-x section-y">
      <p className="font-display text-sm font-bold tracking-widest text-ink-soft uppercase">
        Install
      </p>
      <h2 className="mt-3 max-w-2xl text-h2 text-balance">
        Three steps, then it is your import path.
      </h2>
      <ol className="mt-10 flex flex-col gap-10">
        <Step
          index={1}
          connected
          title="Run the command"
          summary="The files land in your repo through a shadcn registry, at your own paths."
        >
          <InstallCommand />
        </Step>
        <Step
          index={2}
          connected
          title="Mount the provider once"
          summary="It loads motion's features lazily and reads the visitor's reduced-motion setting for you."
        >
          <CodeBlock
            code={providerSnippet}
            className="border-transparent bg-paper-2"
          />
        </Step>
        <Step
          index={3}
          title="Spread a preset"
          summary="A preset is a plain object of motion props. Spread it onto the element it belongs to."
        >
          <CodeBlock
            code={fadeUpSnippet}
            className="border-transparent bg-paper-2"
          />
        </Step>
      </ol>
      <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <Card className="gap-3 p-6 shadow-card">
          <h3 className="text-h3">config.ts is yours</h3>
          <p className="max-w-xl text-pretty text-ink-soft">
            An update ships every other file and never that one.
          </p>
        </Card>
        <Div
          {...staggerParent}
          className="flex flex-col items-start gap-3 lg:w-56"
        >
          <p className="bubble max-w-56 border border-line bg-card px-4 py-3 text-sm text-pretty text-ink shadow-soft">
            I only exist between two places.
          </p>
          <MotionMascot
            width={96}
            ghostFarProps={staggerChild}
            ghostNearProps={staggerChild}
            bodyProps={staggerChild}
          />
        </Div>
      </div>
    </section>
  );
}
