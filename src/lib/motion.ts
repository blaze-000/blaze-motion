// No "use client" — plain data lets Server Components import these presets directly.

import type {
  MotionProps,
  Transition,
  Variants,
  ViewportOptions,
} from "motion/react";

type CubicBezier = [number, number, number, number];

// `variants?: never` turns a stray `variants` key on a target preset into a compile error.
type TargetPreset = MotionProps & { transition: Transition; variants?: never };
type VariantPreset = MotionProps & { variants: Variants };

export const duration = {
  fast: 0.35,
  base: 0.55,
} as const;

export const travel = { sm: 16, md: 28 } as const;

export const zoom = 0.96;

export const staggerStep = 0.08;

export const ease: CubicBezier = [0.16, 1, 0.3, 1];

// `amount` must be "some", never a number — a numeric threshold leaves a taller-than-viewport element stuck at initial state forever.
export const viewport: ViewportOptions = {
  once: true,
  amount: "some",
  margin: "0px 0px -12% 0px",
};

const base: Transition = { duration: duration.base, ease };
const quick: Transition = { duration: duration.fast, ease };

export const fadeUp: TargetPreset = {
  initial: { opacity: 0, y: travel.md },
  whileInView: { opacity: 1, y: 0 },
  viewport,
  transition: base,
};

// No opacity key — an opacity gate would SSR at-fold content invisible until hydration.
export const rise: TargetPreset = {
  initial: { y: travel.sm },
  whileInView: { y: 0 },
  viewport,
  transition: base,
};

export const zoomFade: TargetPreset = {
  initial: { opacity: 0, scale: zoom },
  whileInView: { opacity: 1, scale: 1 },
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
    hidden: { opacity: 0, y: travel.sm },
    visible: { opacity: 1, y: 0, transition: quick },
  },
};
