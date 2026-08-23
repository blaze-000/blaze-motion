import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { OG_IMAGE } from "@/lib/seo";

export const alt = OG_IMAGE.alt;
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

const GLOBALS_FILE = "src/app/globals.css";
const THEME_STATIC_BLOCK = /@theme static \{([\s\S]*?)\n\}/;

// Satori renders this outside the document, so it cannot read a CSS custom property or a
// Tailwind class: these are resolved from the token each one names, read out of globals.css.
async function readPaletteTokens() {
  const source = await readFile(path.join(process.cwd(), GLOBALS_FILE), "utf8");
  const block = THEME_STATIC_BLOCK.exec(source)?.[1];
  if (!block) {
    throw new Error(
      `opengraph-image: ${GLOBALS_FILE} declares no @theme static block.`,
    );
  }

  const read = (token: string) => {
    const value = new RegExp(`${token}:\\s*(#[0-9a-fA-F]{3,8});`).exec(
      block,
    )?.[1];
    if (!value) {
      throw new Error(
        `opengraph-image: ${GLOBALS_FILE}'s @theme static block declares no token named ${token}.`,
      );
    }
    return value;
  };

  return {
    PAPER: read("--color-paper"),
    INK: read("--color-ink"),
    INK_SOFT: read("--color-ink-soft"),
    CARD: read("--color-card"),
    BLAZE: read("--color-blaze-2"),
  };
}

export default async function OpengraphImage() {
  const { PAPER, INK, INK_SOFT, CARD, BLAZE } = await readPaletteTokens();

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        background: PAPER,
        borderBottom: `10px solid ${BLAZE}`,
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          flexDirection: "column",
          justifyContent: "space-between",
          alignSelf: "stretch",
          padding: "76px 0 76px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: INK_SOFT }}>
          blaze-motion
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            color: INK,
          }}
        >
          Your markup doesn't change shape.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: INK_SOFT }}>
          Presets you spread onto your own elements.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 420,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 140 160"
          width={300}
          height={343}
          aria-hidden="true"
        >
          <g transform="translate(-32,32)">
            <rect
              x="53"
              y="41"
              width="66"
              height="66"
              rx="16"
              transform="rotate(45 86 74)"
              fill="none"
              stroke={BLAZE}
              strokeWidth="6"
              opacity=".28"
            />
          </g>
          <g transform="translate(-16,16)">
            <rect
              x="53"
              y="41"
              width="66"
              height="66"
              rx="16"
              transform="rotate(45 86 74)"
              fill="none"
              stroke={BLAZE}
              strokeWidth="6"
              opacity=".55"
            />
          </g>
          <rect
            x="53"
            y="41"
            width="66"
            height="66"
            rx="16"
            transform="rotate(45 86 74)"
            fill={CARD}
            stroke={BLAZE}
            strokeWidth="6"
          />
          <circle cx="71" cy="76" r="9" fill={BLAZE} opacity=".30" />
          <circle cx="107" cy="76" r="9" fill={BLAZE} opacity=".30" />
          <ellipse cx="79" cy="65" rx="6" ry="8" fill={INK} />
          <ellipse cx="99" cy="65" rx="6" ry="8" fill={INK} />
          <circle cx="81" cy="62" r="2.2" fill={CARD} />
          <circle cx="101" cy="62" r="2.2" fill={CARD} />
          <path
            d="M81 80 Q89 89 97 80"
            fill="none"
            stroke={INK}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>,
    size,
  );
}
