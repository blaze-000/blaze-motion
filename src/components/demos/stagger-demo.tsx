import { Li, staggerStep, travel, Ul } from "@/lib/motion";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";

const rows = [
  "Copy, do not install",
  "One file you own",
  "Spread onto your own markup",
  "Every number in config.ts",
];

export function StaggerDemo() {
  return (
    <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900 md:p-8">
      <p className="text-sm text-neutral-500 dark:text-neutral-400">
        Opacity + transform
      </p>
      <Ul {...staggerParent} className="mt-4 flex flex-col gap-2">
        {rows.map((row) => (
          <Li
            key={row}
            {...staggerChild}
            className="rounded-sm border border-neutral-200 px-4 py-3 text-sm dark:border-neutral-800"
          >
            {row}
          </Li>
        ))}
      </Ul>
      <p className="mt-4 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
        Every row starts {travel.sm}px low and invisible, and each one begins{" "}
        {staggerStep}s after the row above it.
      </p>
    </div>
  );
}
