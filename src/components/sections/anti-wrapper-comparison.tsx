"use client";

import { RiCheckLine, RiCloseLine, RiCodeSSlashLine } from "@remixicon/react";
import { AnimatePresence, m } from "motion/react";
import { useId, useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AntiWrapperComparison() {
  const [activeMode, setActiveMode] = useState<"spread" | "wrapper">("spread");
  const panelId = useId();

  return (
    <Card className="flex flex-col justify-between overflow-hidden p-6 shadow-card sm:p-8 lg:col-span-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-blaze text-sm text-blaze-ink shadow-blaze-sm">
              <RiCodeSSlashLine className="size-4" />
            </span>
            <div>
              <h3 className="text-h3">The Anti-Wrapper Engine</h3>
              <p className="text-xs text-ink-soft">
                Compare DOM footprint and developer ergonomics
              </p>
            </div>
          </div>

          <div className="flex rounded-lg border border-line bg-paper-2 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveMode("spread")}
              aria-pressed={activeMode === "spread"}
              aria-controls={panelId}
              className={cn(
                "min-h-10 rounded-md px-3 py-1.5 transition-all sm:min-h-9",
                activeMode === "spread"
                  ? "bg-card text-ink shadow-sm"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              <span aria-hidden="true">✨ </span>blaze-motion
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("wrapper")}
              aria-pressed={activeMode === "wrapper"}
              aria-controls={panelId}
              className={cn(
                "min-h-10 rounded-md px-3 py-1.5 transition-all sm:min-h-9",
                activeMode === "wrapper"
                  ? "bg-card text-ink shadow-sm"
                  : "text-ink-soft hover:text-ink",
              )}
            >
              <span aria-hidden="true">❌ </span>Wrapper Hell
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className="mt-6 overflow-hidden rounded-xl border border-line bg-paper-2/70 p-5"
        >
          <AnimatePresence mode="wait" initial={false}>
            {activeMode === "spread" ? (
              <m.div
                key="spread-mode"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex flex-col gap-3 font-mono text-xs"
              >
                <div className="flex items-center gap-2 text-green-ink">
                  <RiCheckLine className="size-4 shrink-0 font-bold" />
                  <span className="font-bold">
                    1 HTML Element in DOM · CSS Grid / Flexbox 100% Intact
                  </span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-line/60 bg-card p-4 text-ink shadow-sm">
                  <span className="font-bold text-blaze-text">&lt;H2</span>{" "}
                  <span className="font-bold text-clip-ink">
                    &#123;...fadeUp&#125;
                  </span>{" "}
                  <span className="text-ink-soft">
                    className=&quot;text-h2 font-bold&quot;
                  </span>
                  <span className="font-bold text-blaze-text">&gt;</span>
                  <br />
                  <span className="pl-4 text-ink">Modern React Title</span>
                  <br />
                  <span className="font-bold text-blaze-text">&lt;/H2&gt;</span>
                </div>
              </m.div>
            ) : (
              <m.div
                key="wrapper-mode"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex flex-col gap-3 font-mono text-xs"
              >
                <div className="flex items-center gap-2 text-destructive">
                  <RiCloseLine className="size-4 shrink-0 font-bold" />
                  <span className="font-bold">
                    4 Extra Nested &lt;div&gt; Wrappers · Layout Ruined
                  </span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-line/60 bg-card p-4 text-ink opacity-85 shadow-sm">
                  <span className="text-ink-soft">&lt;AnimatePresence&gt;</span>
                  <br />
                  <span className="pl-3 text-ink-soft">
                    &lt;MotionProvider&gt;
                  </span>
                  <br />
                  <span className="pl-6 font-bold text-destructive">
                    &lt;FadeInWrapper&gt;
                  </span>
                  <br />
                  <span className="pl-9 font-bold text-destructive">
                    &lt;SlideUpContainer&gt;
                  </span>
                  <br />
                  <span className="pl-12 text-ink">
                    &lt;h2 className=&quot;text-h2&quot;&gt;Broken CSS
                    Grid&lt;/h2&gt;
                  </span>
                  <br />
                  <span className="pl-9 font-bold text-destructive">
                    &lt;/SlideUpContainer&gt;
                  </span>
                  <br />
                  <span className="pl-6 font-bold text-destructive">
                    &lt;/FadeInWrapper&gt;
                  </span>
                  <br />
                  <span className="pl-3 text-ink-soft">
                    &lt;/MotionProvider&gt;
                  </span>
                  <br />
                  <span className="text-ink-soft">
                    &lt;/AnimatePresence&gt;
                  </span>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-4 text-xs text-ink-soft">
        <span>
          <span aria-hidden="true">✨ </span>Presets spread as props: initial,
          animate, whileInView, transition
        </span>
        <span className="font-mono font-bold text-ink">
          Zero runtime wrapper tax
        </span>
      </div>
    </Card>
  );
}
