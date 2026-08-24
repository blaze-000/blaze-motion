import {
  duration,
  ease,
  fade,
  glow,
  pulseRepeat,
  rest,
  viewport,
  zoom,
} from "../config";
import { base, type TargetPreset } from "../preset-core";

// The interactive states carry their own transition: without it they inherit the entrance's
// duration.base, and a ~100ms press only reaches a tenth of the way to its target.
export const pulseGlow: TargetPreset = {
  // currentColor, never a token: the engine installs into projects that have none of this one's CSS variables.
  initial: {
    opacity: fade.from,
    scale: zoom.in,
    filter: `drop-shadow(0 0 ${glow.from}px currentColor)`,
  },
  whileInView: {
    opacity: fade.to,
    scale: rest.scale,
    filter: `drop-shadow(0 0 ${glow.to}px currentColor)`,
  },
  whileHover: {
    scale: zoom.out,
    transition: { duration: duration.press, ease },
  },
  viewport,
  transition: {
    ...base,
    filter: {
      duration: duration.pulse,
      ease,
      repeat: pulseRepeat,
      repeatType: "mirror",
    },
  },
};
