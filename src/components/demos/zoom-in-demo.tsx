import { rest, Section, zoom, zoomIn } from "@/lib/motion";

export function ZoomInDemo() {
  return (
    <Section
      {...zoomIn}
      className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8"
    >
      <p className="text-sm text-muted-foreground">Above the fold</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Settles up from {zoom.in} to {rest.scale}.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        Scale is a transform, so this preset carries no opacity key — the
        server-rendered HTML is painted and readable, and only the scale waits
        for hydration.
      </p>
    </Section>
  );
}
