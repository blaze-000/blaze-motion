import { rest, viewport, zoom } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const zoomOut: TargetPreset = {
  initial: { scale: zoom.out },
  whileInView: { scale: rest.scale },
  viewport,
  transition: base,
};
