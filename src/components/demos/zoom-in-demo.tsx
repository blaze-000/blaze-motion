import { rest, Section, zoom } from "@/lib/motion";
import { zoomIn } from "@/lib/motion/presets/zoom-in";

export function ZoomInDemo() {
  return (
    <Section
      {...zoomIn}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Scale only
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Settles up from {zoom.in} to {rest.scale}.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        Scale is the only property zoomIn animates: the card grows into its
        resting size on the shared ease curve, and nothing else on it changes.
      </p>
    </Section>
  );
}
