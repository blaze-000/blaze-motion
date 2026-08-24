import {
  duration,
  ease,
  pressScale,
  rest,
  tiltAngle,
  viewport,
  zoom,
} from "../config";
import { base, type TargetPreset } from "../preset-core";

// The interactive states carry their own transition: without it they inherit the entrance's
// duration.base, and a ~100ms press only reaches a tenth of the way to its target.
export const tiltHover: TargetPreset = {
  initial: { scale: zoom.in },
  whileInView: { scale: rest.scale },
  whileHover: {
    scale: zoom.out,
    rotate: tiltAngle,
    transition: { duration: duration.press, ease },
  },
  whileTap: {
    scale: pressScale,
    transition: { duration: duration.press, ease },
  },
  viewport,
  transition: base,
};
