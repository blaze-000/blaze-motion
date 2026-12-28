import { renderOgCard } from "@/lib/og";
import { OG_IMAGE } from "@/lib/seo";

export const alt = "config.ts Generator & Studio — blaze-motion";
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: "blaze-motion / config-generator",
    title: "config.ts Generator & Studio",
    subtitle:
      "Tune durations, travel distances, and cubic-bezier easing visually.",
  });
}
