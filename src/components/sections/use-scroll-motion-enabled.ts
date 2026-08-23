"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

// React does not patch a hydration mismatch on `style`, so a scroll value serialised into the
// server HTML survives hydration forever — empty rail, offset card, even under reduced motion.
export function useScrollMotionEnabled(): boolean {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return mounted && !reduced;
}
