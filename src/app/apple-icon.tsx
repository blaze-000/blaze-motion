import { ImageResponse } from "next/og";
import { OgMascot, readPaletteTokens } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const palette = await readPaletteTokens();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.PAPER,
      }}
    >
      <OgMascot width={132} height={150} palette={palette} />
    </div>,
    size,
  );
}
