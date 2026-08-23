import { rest, Section, zoom } from "@/lib/motion";
import { zoomOut } from "@/lib/motion/presets/zoom-out";

export function ZoomOutDemo() {
  return (
    <Section
      {...zoomOut}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Scale only
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Eases down from {zoom.out} to {rest.scale}.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        The same transform-only contract, read in the other direction: nothing
        is hidden before hydration, so this card stays legible when JavaScript
        never arrives.
      </p>
    </Section>
  );
}
