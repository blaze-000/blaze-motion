import { Section, travel } from "@/lib/motion";
import { fadeLeft } from "@/lib/motion/presets/fade-left";

export function FadeLeftDemo() {
  return (
    <Section
      {...fadeLeft}
      className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8"
    >
      <p className="text-sm text-muted-foreground">Opacity + transform</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Travels leftward into place.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Starts {travel.md}px to the right and fades in as it moves left. It
        carries an opacity key, so the server-rendered markup is hidden until
        hydration.
      </p>
    </Section>
  );
}
