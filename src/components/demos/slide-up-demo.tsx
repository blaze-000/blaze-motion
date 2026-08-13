import { H3, slideUp, travel } from "@/lib/motion";

export function SlideUpDemo() {
  return (
    <section className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Above the fold</p>
      <H3 {...slideUp} className="mt-2 text-2xl font-semibold tracking-tight">
        Readable before JavaScript runs.
      </H3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        No opacity key, so the server-rendered HTML is already legible. Only the
        transform waits for hydration: the heading starts {travel.sm}px low and
        settles upward.
      </p>
    </section>
  );
}
