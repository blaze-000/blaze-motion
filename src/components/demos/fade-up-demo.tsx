import { Section } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";

export function FadeUpDemo() {
  return (
    <Section
      {...fadeUp}
      className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8"
    >
      <p className="text-sm text-muted-foreground">Opacity + transform</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Everything you already wrote, once.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        One preset, spread onto the element the markup already has — no wrapper,
        no extra div, no per-project retuning.
      </p>
    </Section>
  );
}
