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

// No opacity key — an opacity gate SSRs at-fold content invisible until hydration.
export const slideUp: TargetPreset = {
  initial: { y: travel.sm },
  whileInView: { y: rest.y },
  viewport,
  transition: base,
};

export const slideDown: TargetPreset = {
  initial: { y: -travel.sm },
  whileInView: { y: rest.y },
  viewport,
  transition: base,
};

export const slideLeft: TargetPreset = {
  initial: { x: travel.sm },
  whileInView: { x: rest.x },
  viewport,
  transition: base,
};

export const slideRight: TargetPreset = {
  initial: { x: -travel.sm },
  whileInView: { x: rest.x },
  viewport,
  transition: base,
};

export const zoomIn: TargetPreset = {
  initial: { scale: zoom.in },
  whileInView: { scale: rest.scale },
  viewport,
  transition: base,
};

export const zoomOut: TargetPreset = {
  initial: { scale: zoom.out },
  whileInView: { scale: rest.scale },
  viewport,
  transition: base,
};

export const fadeUp: TargetPreset = {
  initial: { opacity: fade.from, y: travel.md },
  whileInView: { opacity: fade.to, y: rest.y },
  viewport,
  transition: base,
};

export const fadeDown: TargetPreset = {
  initial: { opacity: fade.from, y: -travel.md },
  whileInView: { opacity: fade.to, y: rest.y },
  viewport,
  transition: base,
};

export const fadeLeft: TargetPreset = {
  initial: { opacity: fade.from, x: travel.md },
  whileInView: { opacity: fade.to, x: rest.x },
  viewport,
  transition: base,
};

export const fadeRight: TargetPreset = {
  initial: { opacity: fade.from, x: -travel.md },
  whileInView: { opacity: fade.to, x: rest.x },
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
