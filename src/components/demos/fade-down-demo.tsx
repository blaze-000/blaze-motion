import { Section, travel } from "@/lib/motion";
import { fadeDown } from "@/lib/motion/presets/fade-down";

export function FadeDownDemo() {
  return (
    <Section
      {...fadeDown}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Opacity + transform
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Arrives from above, settles down.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        Starts {travel.md}px higher and fades in on the way down. The opacity
        key means the server-rendered markup starts hidden until the animation
        runs.
      </p>
    </Section>
  );
}
