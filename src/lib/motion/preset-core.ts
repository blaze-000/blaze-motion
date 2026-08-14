import type { MotionProps, Transition, Variants } from "motion/react";
import { duration, ease } from "./config";

// A preset setting no opacity key is deliberate — an opacity gate SSRs the element invisible
// until hydration runs. `variants?: never` makes withDelay(staggerParent) a compile error.
export type TargetPreset = MotionProps & {
  transition: Transition;
  variants?: never;
};
export type VariantPreset = MotionProps & { variants: Variants };

export const base: Transition = { duration: duration.base, ease };
export const quick: Transition = { duration: duration.fast, ease };

export function withDelay(preset: TargetPreset, delay: number): TargetPreset {
  return { ...preset, transition: { ...preset.transition, delay } };
}
