import { Section } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";

export function FadeUpDemo() {
  return (
    <Section
      {...fadeUp}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Opacity + transform
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Everything you already wrote, once.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        One preset, spread onto the element the markup already has.
      </p>
    </Section>
  );
}
