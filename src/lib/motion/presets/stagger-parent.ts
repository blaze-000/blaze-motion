import { staggerStep, viewport } from "../config";
import type { VariantPreset } from "../preset-core";

export const staggerParent: VariantPreset = {
  initial: "hidden",
  whileInView: "visible",
  viewport,
  variants: {
    hidden: {},
    visible: { transition: { staggerChildren: staggerStep } },
  },
};
