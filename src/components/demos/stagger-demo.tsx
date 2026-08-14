import { Li, staggerStep, travel, Ul } from "@/lib/motion";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";

const rows = [
  "Copy, do not install",
  "One file you own",
  "No wrappers",
  "Every number in config.ts",
];

export function StaggerDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border bg-background p-6 md:p-8">
      <p className="text-sm text-muted-foreground">Opacity + transform</p>
      <Ul {...staggerParent} className="mt-4 flex flex-col gap-2">
        {rows.map((row) => (
          <Li
            key={row}
            {...staggerChild}
            className="rounded-lg border px-4 py-3 text-sm"
          >
            {row}
          </Li>
        ))}
      </Ul>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Every row starts {travel.sm}px low and invisible, and each one begins{" "}
        {staggerStep}s after the row above it.
      </p>
    </div>
  );
}
