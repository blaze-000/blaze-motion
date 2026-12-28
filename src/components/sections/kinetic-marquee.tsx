import Link from "next/link";
import { MarqueePause } from "@/components/sections/kinetic-marquee-pause";
import { ELEMENT_COUNT } from "@/lib/motion";
import { presets } from "@/lib/registry";

const HIGHLIGHTS = [
  { label: "Zero Wrapper Tax", tag: "Clean DOM" },
  { label: `${ELEMENT_COUNT} Animated HTML Elements`, tag: "Native Tags" },
  { label: "Spread-First Architecture", tag: "Simple JSX" },
  { label: "shadcn Registry Native", tag: "Copy-Paste" },
  { label: "Centralized config.ts", tag: "Full Control" },
  { label: "LCP & SSR Safe", tag: "Performance" },
  { label: "Auto Reduced-Motion Kill", tag: "A11y Floor" },
  { label: "React 19 & Next 16 Ready", tag: "Latest Stack" },
];

const HALVES = [false, true] as const;

export function KineticMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-line bg-paper-2/40 py-6 [contain:layout_style]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-paper to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-paper to-transparent sm:w-28"
      />

      <MarqueePause>
        <div className="flex flex-col gap-3.5">
          {/* Each half carries its own trailing gap (pr-3), so the two halves are
              exactly equal and -50% lands one whole period for any gap value. */}
          <div className="flex overflow-hidden select-none">
            <div className="flex shrink-0 animate-marquee items-center group-data-paused/marquee:[animation-play-state:paused] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {HALVES.map((duplicate) => (
                <div
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {presets.map((preset) => (
                    <Link
                      key={preset.slug}
                      href={`/components/${preset.slug}`}
                      tabIndex={duplicate ? -1 : undefined}
                      className="group flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 shadow-soft transition-all hover:border-blaze-2/60 hover:shadow-card-hover"
                    >
                      <span className="flex size-2 rounded-full bg-blaze-2 transition-transform group-hover:scale-150" />
                      <span className="font-mono text-xs font-bold text-ink group-hover:text-blaze-text">
                        {preset.title}
                      </span>
                      <span className="rounded bg-paper-2 px-1.5 py-0.5 text-xs font-medium text-ink-soft">
                        preset
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex overflow-hidden select-none">
            <div className="flex shrink-0 animate-marquee-reverse items-center group-data-paused/marquee:[animation-play-state:paused] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
              {HALVES.map((duplicate) => (
                <div
                  key={String(duplicate)}
                  aria-hidden={duplicate || undefined}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 rounded-full border border-line/70 bg-paper px-4 py-1.5 text-xs"
                    >
                      <span className="size-1.5 rounded-full bg-clip" />
                      <span className="font-semibold text-ink">
                        {item.label}
                      </span>
                      <span className="rounded bg-clip-soft px-1.5 py-0.5 font-mono text-xs font-bold text-clip-ink">
                        {item.tag}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </MarqueePause>
    </div>
  );
}
