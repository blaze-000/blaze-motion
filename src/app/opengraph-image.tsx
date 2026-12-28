import { renderOgCard } from "@/lib/og";
import { OG_IMAGE } from "@/lib/seo";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: "blaze-motion",
    title: "Your markup doesn't change shape.",
    subtitle: "Presets you spread onto your own elements.",
  });
}
