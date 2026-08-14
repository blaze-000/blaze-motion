import { fade, rest, travel, viewport } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const fadeDown: TargetPreset = {
  initial: { opacity: fade.from, y: -travel.md },
  whileInView: { opacity: fade.to, y: rest.y },
  viewport,
  transition: base,
};
