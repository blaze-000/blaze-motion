// Inline rather than a CSS background: the site's CSP is `img-src 'self'`, which blocks a
// data-URI image, and feTurbulence generates its own source so no asset is needed either way.
export function PaperGrain() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-1 size-full opacity-50 mix-blend-multiply"
    >
      <filter id="paper-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.9"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect
        width="100%"
        height="100%"
        filter="url(#paper-grain)"
        opacity="0.045"
      />
    </svg>
  );
}
