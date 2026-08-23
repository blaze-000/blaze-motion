import { blur, Section } from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";

export function BlurInDemo() {
  return (
    <Section
      {...blurIn}
      className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8"
    >
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Blur + opacity
      </p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Resolves from {blur.from}px to {blur.to}px.
      </p>
      <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        The filter and the opacity animate together for a soft focus pull into
        place.
      </p>
    </Section>
  );
}
