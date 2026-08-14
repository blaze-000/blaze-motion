import { rest, viewport, zoom } from "../config";
import { base, type TargetPreset } from "../preset-core";

export const zoomIn: TargetPreset = {
  initial: { scale: zoom.in },
  whileInView: { scale: rest.scale },
  viewport,
  transition: base,
};
