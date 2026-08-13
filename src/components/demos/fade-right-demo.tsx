import { fadeRight, Section, travel } from "@/lib/motion";

export function FadeRightDemo() {
  return (
    <Section
      {...fadeRight}
      className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8"
    >
      <p className="text-sm text-muted-foreground">Below the fold</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Travels rightward into place.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The mirror of fadeLeft: it starts {travel.md}px to the left and fades in
        as it moves right. Same opacity gate, same below-the-fold rule.
      </p>
    </Section>
  );
}
