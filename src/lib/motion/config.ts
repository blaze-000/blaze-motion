// Yours. Every number lives here, and the update command ships every other file in this
// folder but never this one — new values arrive as a diff to paste, not as an overwrite.

import type { ViewportOptions } from "motion/react";

type CubicBezier = [number, number, number, number];

export const duration = {
  press: 0.12,
  fast: 0.65,
  base: 0.85,
  pulse: 1.1,
} as const;

export const travel = { sm: 16, md: 28 } as const;

export const staggerStep = 0.08;

export const ease: CubicBezier = [0.16, 1, 0.3, 1];

export const fade = { from: 0, to: 1 } as const;

export const zoom = { in: 0.9, out: 1.08 } as const;

export const pressScale = 0.97;

export const tiltAngle = 2.5;

export const blur = { from: 8, to: 0 } as const;

export const glow = { from: 0, to: 24 } as const;

// A finite count, not Infinity: the halo is a `filter`, and motion only cuts POSITIONAL keys
// short under a reduced-motion preference — a looping glow would run forever with no escape.
export const pulseRepeat = 2;

export const rest = { x: 0, y: 0, scale: 1 } as const;

// `amount` must be "some", never a number — a numeric threshold leaves a taller-than-viewport
// element stuck at its initial state forever.
export const viewport: ViewportOptions = {
  once: true,
  amount: "some",
  margin: "0px 0px -20% 0px",
};
