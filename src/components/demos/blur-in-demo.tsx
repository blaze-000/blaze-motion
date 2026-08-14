import { blur, Section } from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";

export function BlurInDemo() {
  return (
    <Section
      {...blurIn}
      className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8"
    >
      <p className="text-sm text-muted-foreground">Blur + opacity</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight">
        Resolves from {blur.from}px to {blur.to}px.
      </p>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        The filter and the opacity animate together, so this text is in the
        server-rendered markup but unreadable until the animation runs. A
        reduced-motion preference strips neither key, so the blur still plays.
      </p>
    </Section>
  );
}
