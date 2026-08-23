import { Section, travel } from "@/lib/motion";
import { slideDown } from "@/lib/motion/presets/slide-down";

export function SlideDownDemo() {
  return (
    <Section
      {...slideDown}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Transform only
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Settles down into place.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        The mirror of slideUp: the heading starts {travel.sm}px high and drops
        to rest. Transform only, so the text is painted in the server HTML
        either way.
      </p>
    </Section>
  );
}
