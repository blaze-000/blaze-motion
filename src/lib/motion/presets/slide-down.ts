import { rest, travel, viewport } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const slideDown: TargetPreset = {
  initial: { y: -travel.sm },
  whileInView: { y: rest.y },
  viewport,
  transition: base,
};
