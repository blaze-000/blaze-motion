import { Badge } from "@/components/ui/badge";
import {
  Div,
  Li,
  type TargetPreset,
  Ul,
  type VariantPreset,
} from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";
import { fadeDown } from "@/lib/motion/presets/fade-down";
import { fadeLeft } from "@/lib/motion/presets/fade-left";
import { fadeRight } from "@/lib/motion/presets/fade-right";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { slideDown } from "@/lib/motion/presets/slide-down";
import { slideLeft } from "@/lib/motion/presets/slide-left";
import { slideRight } from "@/lib/motion/presets/slide-right";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";
import { zoomIn } from "@/lib/motion/presets/zoom-in";
import { zoomOut } from "@/lib/motion/presets/zoom-out";
import {
  firstSentence,
  type PresetEntry,
  type PresetName,
} from "@/lib/registry";
import { cn } from "@/lib/utils";

// `satisfies Record<PresetName, …>` is the anti-rot: a preset added to the registry and not
// to this map is a type error, so the catalog can never silently render a dead stage.
const presetByName = {
  blurIn,
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeUp,
  slideDown,
  slideLeft,
  slideRight,
  slideUp,
  staggerChild,
  staggerParent,
  zoomIn,
  zoomOut,
} satisfies Record<PresetName, TargetPreset | VariantPreset>;

const STEPS = ["first", "second", "third"];

function Stage({ entry }: { entry: PresetEntry }) {
  const keys = new Set(entry.targets.map((row) => row.key));
  const [lead, follower] = entry.exports.map((name) => presetByName[name]);
  const outlined = keys.has("scale") || keys.has("filter");

  return (
    <div
      aria-hidden
      className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-paper-2"
    >
      <div className="absolute inset-0">
        {keys.has("y") ? (
          <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
        ) : null}
        {keys.has("x") ? (
          <span className="absolute inset-y-0 left-1/2 w-px bg-line" />
        ) : null}
        {outlined ? (
          <span
            className={cn(
              "absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-line",
              keys.has("filter") && "border-dashed",
            )}
          />
        ) : null}
        {follower ? (
          <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 gap-2">
            {STEPS.map((step) => (
              <span key={step} className="flex w-9 justify-center">
                <span className="h-3 w-px bg-line" />
              </span>
            ))}
          </span>
        ) : null}
      </div>
      {follower ? (
        <Ul {...(lead ?? {})} className="relative flex items-center gap-2">
          {STEPS.map((step) => (
            <Li
              key={step}
              {...follower}
              className="size-9 rounded-sm bg-blaze"
            />
          ))}
        </Ul>
      ) : (
        <Div
          {...(lead ?? {})}
          className="relative size-10 rounded-sm bg-blaze"
        />
      )}
    </div>
  );
}

export function PresetChip({ entry }: { entry: PresetEntry }) {
  const gated = entry.targets.some(
    (row) => row.key === "opacity" || row.key === "filter",
  );

  return (
    <Li
      {...staggerChild}
      className="flex h-full flex-col gap-4 rounded-card border border-line bg-card p-4 shadow-card"
    >
      <Stage entry={entry} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-mono text-sm font-semibold text-ink">
          {entry.title}
        </h4>
        <Badge tone={gated ? "blaze" : "clip"}>
          {gated ? "Starts transparent" : "Transform only"}
        </Badge>
      </div>
      <p className="text-sm leading-6 text-pretty text-ink-soft">
        {firstSentence(entry.summary)}
      </p>
    </Li>
  );
}
