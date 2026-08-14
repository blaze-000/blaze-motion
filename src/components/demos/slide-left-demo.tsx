import { H3, travel } from "@/lib/motion";
import { slideLeft } from "@/lib/motion/presets/slide-left";

export function SlideLeftDemo() {
  return (
    <section className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Transform only</p>
      <H3 {...slideLeft} className="mt-2 text-2xl font-semibold tracking-tight">
        Travels leftward to rest.
      </H3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The heading starts {travel.sm}px to the right and moves left. No opacity
        key, so nothing is hidden while the JavaScript is still on the wire.
      </p>
    </section>
  );
}
