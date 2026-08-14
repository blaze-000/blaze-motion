import { fade, rest, travel, viewport } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const fadeRight: TargetPreset = {
  initial: { opacity: fade.from, x: -travel.md },
  whileInView: { opacity: fade.to, x: rest.x },
  viewport,
  transition: base,
};
