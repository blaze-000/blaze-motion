import { Section, travel } from "@/lib/motion";
import { fadeLeft } from "@/lib/motion/presets/fade-left";

export function FadeLeftDemo() {
  return (
    <Section
      {...fadeLeft}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Opacity + transform
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Travels leftward into place.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        Starts {travel.md}px to the right and fades in as it moves left. It
        carries an opacity key, so the server-rendered markup is hidden until
        hydration.
      </p>
    </Section>
  );
}
