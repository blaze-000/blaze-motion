import { H3, travel } from "@/lib/motion";
import { slideRight } from "@/lib/motion/presets/slide-right";

export function SlideRightDemo() {
  return (
    <section className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Transform only</p>
      <H3
        {...slideRight}
        className="mt-2 text-2xl font-semibold tracking-tight"
      >
        Travels rightward to rest.
      </H3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The heading starts {travel.sm}px to the left and moves right. Transform
        only — the same ease curve every preset uses, with nothing gated behind
        hydration.
      </p>
    </section>
  );
}
