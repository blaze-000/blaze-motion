import {
  RiLayoutGridLine,
  RiShieldCheckLine,
  RiSpeedUpLine,
} from "@remixicon/react";
import { AntiWrapperComparison } from "@/components/sections/anti-wrapper-comparison";
import { AntiWrapperPhysics } from "@/components/sections/anti-wrapper-physics";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Div, ELEMENT_COUNT } from "@/lib/motion";

const PRIMITIVES_LIST = [
  "Div",
  "Section",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "Span",
  "Button",
  "Ul",
  "Li",
  "Article",
  "Aside",
  "Nav",
  "Header",
  "Footer",
  "Main",
  "Form",
  "Input",
  "Label",
];

export function AntiWrapperBento() {
  return (
    <section className="container gutter-x section-y">
      <div className="flex flex-col items-start gap-3">
        <Badge tone="blaze" className="gap-1.5 font-mono text-xs">
          <RiShieldCheckLine className="size-3.5 text-blaze-2" />
          ARCHITECTURE
        </Badge>
        <h2 className="max-w-3xl text-h2 text-balance">
          Engineered for developers who hate DOM pollution.
        </h2>
        <p className="max-w-2xl text-lead text-pretty text-ink-soft">
          Most animation libraries force you to nest 5 layers of wrapper
          components. blaze-motion spreads straight into your tags so your
          layout never breaks.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-12">
        <AntiWrapperComparison />
        <AntiWrapperPhysics />
        <Card className="flex flex-col justify-between p-6 shadow-card sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-green text-sm text-green-fill-ink">
                <RiSpeedUpLine className="size-4" />
              </span>
              <div>
                <h3 className="text-h3">LCP & At-Fold Safety</h3>
                <p className="text-xs text-ink-soft">
                  The smart prefix architecture
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Google Chrome&apos;s LCP algorithm penalizes elements rendered at{" "}
              <code className="font-mono text-ink">opacity: 0</code>.
              blaze-motion categorizes presets by prefix so you never hurt SEO:
            </p>

            <div className="mt-5 space-y-3 font-mono text-xs">
              <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-3 shadow-soft">
                <span className="rounded bg-green-soft px-2 py-0.5 font-bold text-green-ink">
                  slide* / zoom*
                </span>
                <div className="text-ink">
                  <p className="font-bold">Above-the-fold safe</p>
                  <p className="text-xs text-ink-soft">
                    Pure transform. 100% opacity on SSR.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-lg border border-line bg-card p-3 shadow-soft">
                <span className="rounded bg-blaze-tint px-2 py-0.5 font-bold text-blaze-deep">
                  fade* / stagger
                </span>
                <div className="text-ink">
                  <p className="font-bold">Below-the-fold entrance</p>
                  <p className="text-xs text-ink-soft">
                    Opacity gated for smooth viewport triggers.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-line/60 pt-3 font-mono text-xs text-ink-soft">
            Core Web Vitals friendly by design
          </div>
        </Card>

        <Card className="flex flex-col justify-between p-6 shadow-card sm:p-8 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-blaze-deep text-sm text-blaze-ink">
                  <RiLayoutGridLine className="size-4" />
                </span>
                <div>
                  <h3 className="text-h3">
                    {ELEMENT_COUNT} Native HTML Elements
                  </h3>
                  <p className="text-xs text-ink-soft">
                    Every standard tag exported and motion-ready
                  </p>
                </div>
              </div>
              <Badge tone="neutral" className="font-mono text-xs">
                Zero SVG Overhead
              </Badge>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Import exactly the tag you need directly from{" "}
              <code className="font-mono text-ink">@/lib/motion</code>.
              Capitalized PascalCase aliases prevent global scope collisions and
              preserve semantic HTML.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {PRIMITIVES_LIST.map((tag) => (
                <Div
                  key={tag}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex cursor-pointer items-center gap-1 rounded-lg border border-line bg-card px-3 py-1.5 font-mono text-xs font-semibold text-ink shadow-soft transition-colors hover:border-blaze-2/80 hover:bg-blaze-tint"
                >
                  <span className="text-blaze-2">&lt;</span>
                  <span>{tag}</span>
                  <span className="text-blaze-2">&gt;</span>
                </Div>
              ))}
              <span className="inline-flex items-center px-2 py-1 font-mono text-xs text-ink-soft">
                Showing {PRIMITIVES_LIST.length} of {ELEMENT_COUNT} elements
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-line/60 pt-4 text-xs text-ink-soft">
            <code>
              import &#123; Div, Section, H2, Button &#125; from
              &quot;@/lib/motion&quot;;
            </code>
          </div>
        </Card>
      </div>
    </section>
  );
}
