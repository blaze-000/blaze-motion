import { fade, rest, travel } from "../config";
import { quick, type VariantPreset } from "../preset-core";

export const staggerChild: VariantPreset = {
  variants: {
    hidden: { opacity: fade.from, y: travel.sm },
    visible: { opacity: fade.to, y: rest.y, transition: quick },
  },
};
