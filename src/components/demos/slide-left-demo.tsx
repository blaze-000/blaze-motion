import { Section, travel } from "@/lib/motion";
import { slideLeft } from "@/lib/motion/presets/slide-left";

export function SlideLeftDemo() {
  return (
    <Section
      {...slideLeft}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Transform only
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Travels leftward to rest.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        The heading starts {travel.sm}px to the right and moves left. No opacity
        key, so nothing is hidden while the JavaScript is still on the wire.
      </p>
    </Section>
  );
}
