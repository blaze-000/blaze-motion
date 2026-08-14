import { H3, travel } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function SlideUpDemo() {
  return (
    <section className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Transform only</p>
      <H3 {...slideUp} className="mt-2 text-2xl font-semibold tracking-tight">
        Travels up into place.
      </H3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The heading starts {travel.sm}px low and settles upward. slideUp sets no
        opacity key, so the y transform is the only property that animates.
      </p>
    </section>
  );
}
