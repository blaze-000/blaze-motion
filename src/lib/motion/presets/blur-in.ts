import { blur, fade, viewport } from "../config";
import { base, type TargetPreset } from "../preset-core";

// Both states carry the same filter function in the same order — motion falls back to an
// instant cut the moment the number of interpolatable values differs (e.g. a `none` target).
export const blurIn: TargetPreset = {
  initial: { opacity: fade.from, filter: `blur(${blur.from}px)` },
  whileInView: { opacity: fade.to, filter: `blur(${blur.to}px)` },
  viewport,
  transition: base,
};
