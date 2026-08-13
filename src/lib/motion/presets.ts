import type { MotionProps, Transition, Variants } from "motion/react";
import {
  duration,
  ease,
  fade,
  rest,
  staggerStep,
  travel,
  viewport,
  zoom,
} from "./config";

// `variants?: never` turns withDelay(staggerParent) into a compile error instead of a no-op.
export type TargetPreset = MotionProps & {
  transition: Transition;
  variants?: never;
};
export type VariantPreset = MotionProps & { variants: Variants };

const base: Transition = { duration: duration.base, ease };
const quick: Transition = { duration: duration.fast, ease };

export const fadeUp: TargetPreset = {
  initial: { opacity: fade.from, y: travel.md },
  whileInView: { opacity: fade.to, y: rest.y },
  viewport,
  transition: base,
};

// No opacity key — an opacity gate SSRs at-fold content invisible until hydration.
export const rise: TargetPreset = {
  initial: { y: travel.sm },
  whileInView: { y: rest.y },
  viewport,
  transition: base,
};

export const zoomFade: TargetPreset = {
  initial: { opacity: fade.from, scale: zoom },
  whileInView: { opacity: fade.to, scale: rest.scale },
  viewport,
  transition: base,
};

export const staggerParent: VariantPreset = {
  initial: "hidden",
  whileInView: "visible",
  viewport,
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: staggerStep } },
  },
};

export const staggerChild: VariantPreset = {
  variants: {
    hidden: { opacity: fade.from, y: travel.sm },
    visible: { opacity: fade.to, y: rest.y, transition: quick },
  },
};

export function withDelay(preset: TargetPreset, delay: number): TargetPreset {
  return { ...preset, transition: { ...preset.transition, delay } };
}
