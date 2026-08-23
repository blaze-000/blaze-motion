const SIZE = 66;
const HALF = SIZE / 2;

type Keyframe = { x: number; y: number; opacity: number };

const CORNER: Keyframe[] = [
  { x: 760, y: 460, opacity: 0.04 },
  { x: 830, y: 390, opacity: 0.05 },
  { x: 900, y: 320, opacity: 0.06 },
  { x: 970, y: 250, opacity: 0.07 },
  { x: 1040, y: 180, opacity: 0.08 },
  { x: 1110, y: 110, opacity: 0.09 },
  { x: 1180, y: 40, opacity: 0.1 },
];

const BAND: Keyframe[] = [
  { x: 60, y: 430, opacity: 0.1 },
  { x: 300, y: 380, opacity: 0.13 },
  { x: 540, y: 330, opacity: 0.16 },
  { x: 780, y: 280, opacity: 0.19 },
  { x: 1020, y: 230, opacity: 0.22 },
  { x: 1260, y: 180, opacity: 0.25 },
  { x: 1500, y: 130, opacity: 0.28 },
];

function Diamond({ x, y, opacity }: Keyframe) {
  return (
    <rect
      x={x - HALF}
      y={y - HALF}
      width={SIZE}
      height={SIZE}
      rx="16"
      transform={`rotate(45 ${x} ${y})`}
      strokeWidth="6"
      opacity={opacity}
      className="fill-none stroke-blaze-2"
    />
  );
}

export function CornerKeyframeField() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 400"
      preserveAspectRatio="xMaxYMax slice"
      className="pointer-events-none absolute inset-0 z-0 size-full"
    >
      {CORNER.map((point) => (
        <Diamond key={point.x} {...point} />
      ))}
    </svg>
  );
}

export function BandKeyframeField() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 500"
      className="pointer-events-none absolute inset-0 size-full"
    >
      {BAND.map((point) => (
        <Diamond key={point.x} {...point} />
      ))}
    </svg>
  );
}
