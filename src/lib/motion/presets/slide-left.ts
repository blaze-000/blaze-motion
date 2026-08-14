import { rest, travel, viewport } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const slideLeft: TargetPreset = {
  initial: { x: travel.sm },
  whileInView: { x: rest.x },
  viewport,
  transition: base,
};
