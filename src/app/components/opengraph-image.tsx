import { renderOgCard } from "@/lib/og";
import { presets } from "@/lib/registry";
import { OG_IMAGE } from "@/lib/seo";

export const alt = "Motion presets — blaze-motion";
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: "blaze-motion / components",
    title: "Motion presets",
    subtitle: `${presets.length} entrance & interaction presets you spread onto your own elements.`,
  });
}
