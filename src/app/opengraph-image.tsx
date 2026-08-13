import { ImageResponse } from "next/og";
import { OG_IMAGE } from "@/lib/seo";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000000",
        padding: "80px",
        borderBottom: "8px solid #27272a",
      }}
    >
      <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>
        blaze-motion
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 84,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: "#fafafa",
        }}
      >
        One motion config, not one per project.
      </div>
      <div style={{ display: "flex", fontSize: 28, color: "#a1a1aa" }}>
        The motion.dev provider and presets, decided once.
      </div>
    </div>,
    size,
  );
}
