import { Section, travel } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function SlideUpDemo() {
  return (
    <Section
      {...slideUp}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Transform only
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Travels up into place.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        The heading starts {travel.sm}px low and settles upward. slideUp sets no
        opacity key, so the y transform is the only property that animates.
      </p>
    </Section>
  );
}
