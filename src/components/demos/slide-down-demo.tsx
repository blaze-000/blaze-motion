import { H3, travel } from "@/lib/motion";
import { slideDown } from "@/lib/motion/presets/slide-down";

export function SlideDownDemo() {
  return (
    <section className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Transform only</p>
      <H3 {...slideDown} className="mt-2 text-2xl font-semibold tracking-tight">
        Settles down into place.
      </H3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The mirror of slideUp: the heading starts {travel.sm}px high and drops
        to rest. Transform only, so the text is painted in the server HTML
        either way.
      </p>
    </section>
  );
}
