import { type TargetPreset, type VariantPreset, viewport } from "@/lib/motion";
import { blurIn } from "@/lib/motion/presets/blur-in";
import { fadeDown } from "@/lib/motion/presets/fade-down";
import { fadeLeft } from "@/lib/motion/presets/fade-left";
import { fadeRight } from "@/lib/motion/presets/fade-right";
import { fadeUp } from "@/lib/motion/presets/fade-up";
import { pulseGlow } from "@/lib/motion/presets/pulse-glow";
import { slideDown } from "@/lib/motion/presets/slide-down";
import { slideLeft } from "@/lib/motion/presets/slide-left";
import { slideRight } from "@/lib/motion/presets/slide-right";
import { slideUp } from "@/lib/motion/presets/slide-up";
import { staggerChild } from "@/lib/motion/presets/stagger-child";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";
import { tiltHover } from "@/lib/motion/presets/tilt-hover";
import { zoomIn } from "@/lib/motion/presets/zoom-in";
import { zoomOut } from "@/lib/motion/presets/zoom-out";
import { SITE_URL } from "@/lib/seo";

// The engine no longer has a module to enumerate, so this record is what PresetName is read
// from: a preset file left out of it is invisible to the coverage check at the bottom.
const catalog = {
  blurIn,
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeUp,
  pulseGlow,
  slideDown,
  slideLeft,
  slideRight,
  slideUp,
  staggerChild,
  staggerParent,
  tiltHover,
  zoomIn,
  zoomOut,
} satisfies Record<string, TargetPreset | VariantPreset>;

export type PresetName = keyof typeof catalog;

const modulePath = (name: PresetName) =>
  `@/lib/motion/presets/${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;

export const PACKAGE_MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;

export type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const runner: Record<PackageManager, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
};

const registryCommand = (item: string, manager: PackageManager = "npm") =>
  `${runner[manager]} shadcn@latest add ${SITE_URL}/r/${item}.json`;

export const REGISTRY_ITEM = "motion";

export const installCommand = registryCommand(REGISTRY_ITEM);

export function installCommandFor(
  manager: PackageManager,
  item: string = REGISTRY_ITEM,
): string {
  return registryCommand(item, manager);
}

export type TargetRow = {
  key: string;
  initial: string;
  inView: string;
  reducedMotion: string;
  source: string;
};

export type ConfigRow = { key: string; value: string; source: string };

export type PresetEntry = {
  slug: string;
  title: string;
  exports: PresetName[];
  summary: string;
  usage: string;
  targets: TargetRow[];
  transition: ConfigRow[];
};

type Spread = { element: string; exportName: PresetName };

const asRecord = (value: unknown) => (value ?? {}) as Record<string, unknown>;

// These rows are public documentation built from data that is fully known at module load, so a
// gap is a build failure rather than an em-dash or a literal "undefined" rendered into a table.
function required<T>(value: T | undefined, message: string): T {
  if (value === undefined) throw new Error(message);
  return value;
}

const missingSource = (name: PresetName, key: string) =>
  `registry: ${name} has no source token mapped for "${key}".`;

// motion-dom's `positionalKeys`, copied because no resolvable entry point exports it: a
// reduced-motion preference cuts these to their target and animates every other key.
const POSITIONAL_KEYS = new Set([
  "width",
  "height",
  "top",
  "left",
  "right",
  "bottom",
  "transformPerspective",
  "x",
  "y",
  "z",
  "translateX",
  "translateY",
  "translateZ",
  "scale",
  "scaleX",
  "scaleY",
  "rotate",
  "rotateX",
  "rotateY",
  "rotateZ",
  "skew",
  "skewX",
  "skewY",
]);

const NON_POSITIONAL_KEYS = new Set(["opacity", "filter"]);

function underReducedMotion(name: PresetName, key: string): string {
  if (POSITIONAL_KEYS.has(key)) return "Instant";
  if (NON_POSITIONAL_KEYS.has(key)) return "Animates";
  throw new Error(
    `registry: ${name} animates "${key}", which appears in neither the positionalKeys copy nor the keys known to survive a reduced-motion preference. Check motion-dom's keys-position.mjs and classify it.`,
  );
}

function targetRows(
  name: PresetName,
  preset: TargetPreset,
  sources: Record<string, string>,
): TargetRow[] {
  const initial = asRecord(preset.initial);
  const inView = asRecord(preset.whileInView);

  return Object.keys(initial).map((key) => ({
    key,
    initial: String(initial[key]),
    inView: String(
      required(
        inView[key],
        `registry: ${name} sets "${key}" in initial but never resets it in whileInView.`,
      ),
    ),
    reducedMotion: underReducedMotion(name, key),
    source: required(sources[key], missingSource(name, key)),
  }));
}

function transitionRows(
  name: PresetName,
  preset: TargetPreset,
  sources: Record<string, string>,
): ConfigRow[] {
  return Object.entries(asRecord(preset.transition)).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
    source: required(sources[key], missingSource(name, key)),
  }));
}

function variantTargetRows(
  name: PresetName,
  preset: VariantPreset,
  sources: Record<string, string>,
): TargetRow[] {
  const hidden = asRecord(preset.variants.hidden);
  const visible = asRecord(preset.variants.visible);

  return Object.keys(hidden).map((key) => ({
    key,
    initial: String(hidden[key]),
    inView: String(
      required(
        visible[key],
        `registry: ${name} sets "${key}" in the hidden variant but never resets it in visible.`,
      ),
    ),
    reducedMotion: underReducedMotion(name, key),
    source: required(sources[key], missingSource(name, key)),
  }));
}

function variantTransitionRows(
  name: PresetName,
  preset: VariantPreset,
  sources: Record<string, string>,
): ConfigRow[] {
  const visible = asRecord(preset.variants.visible);

  return Object.entries(asRecord(visible.transition)).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
    source: required(sources[key], missingSource(name, key)),
  }));
}

const viewportRows: ConfigRow[] = Object.entries(asRecord(viewport)).map(
  ([key, value]) => ({
    key: `viewport.${key}`,
    value: JSON.stringify(value),
    source: "viewport",
  }),
);

function usageSnippet({ element, exportName }: Spread): string {
  return `import { ${element} } from "@/lib/motion";
import { ${exportName} } from "${modulePath(exportName)}";

export function Features() {
  return (
    <${element} {...${exportName}} className="grid gap-6 md:grid-cols-3">
      <FeatureCard title="Copy, do not install" />
      <FeatureCard title="One file you own" />
      <FeatureCard title="Presets you spread" />
    </${element}>
  );
}`;
}

function pairUsageSnippet(parent: Spread, child: Spread): string {
  const elements = [parent.element, child.element]
    .sort((left, right) => left.localeCompare(right))
    .join(", ");

  const presetImports = [parent.exportName, child.exportName]
    .sort((left, right) => left.localeCompare(right))
    .map((name) => `import { ${name} } from "${modulePath(name)}";`)
    .join("\n");

  return `import { ${elements} } from "@/lib/motion";
${presetImports}

export function Features() {
  return (
    <${parent.element} {...${parent.exportName}} className="grid gap-6 md:grid-cols-3">
      {features.map((feature) => (
        <${child.element} key={feature.title} {...${child.exportName}}>
          <FeatureCard title={feature.title} />
        </${child.element}>
      ))}
    </${parent.element}>
  );
}`;
}

const staggerUsage = pairUsageSnippet(
  { element: "Ul", exportName: "staggerParent" },
  { element: "Li", exportName: "staggerChild" },
);

export const presets = [
  {
    slug: "fade-up",
    title: "fadeUp",
    exports: ["fadeUp"],
    summary:
      "The headline entrance. Content fades in from transparent while travelling up into its resting position as it enters the viewport.",
    usage: usageSnippet({ element: "Section", exportName: "fadeUp" }),
    targets: targetRows("fadeUp", fadeUp, {
      opacity: "fade.from → fade.to",
      y: "travel.md → rest.y",
    }),
    transition: [
      ...transitionRows("fadeUp", fadeUp, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "fade-down",
    title: "fadeDown",
    exports: ["fadeDown"],
    summary:
      "Starts above its resting position and fades in on the way down, which reads well for panels that belong to something overhead.",
    usage: usageSnippet({ element: "Section", exportName: "fadeDown" }),
    targets: targetRows("fadeDown", fadeDown, {
      opacity: "fade.from → fade.to",
      y: "-travel.md → rest.y",
    }),
    transition: [
      ...transitionRows("fadeDown", fadeDown, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "fade-left",
    title: "fadeLeft",
    exports: ["fadeLeft"],
    summary:
      "Enters from the right and fades leftward into rest, suiting content that should read as arriving from off the right edge.",
    usage: usageSnippet({ element: "Section", exportName: "fadeLeft" }),
    targets: targetRows("fadeLeft", fadeLeft, {
      opacity: "fade.from → fade.to",
      x: "travel.md → rest.x",
    }),
    transition: [
      ...transitionRows("fadeLeft", fadeLeft, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "fade-right",
    title: "fadeRight",
    exports: ["fadeRight"],
    summary:
      "The mirror of fadeLeft on the x axis: it starts to the left of rest and fades rightward into place.",
    usage: usageSnippet({ element: "Section", exportName: "fadeRight" }),
    targets: targetRows("fadeRight", fadeRight, {
      opacity: "fade.from → fade.to",
      x: "-travel.md → rest.x",
    }),
    transition: [
      ...transitionRows("fadeRight", fadeRight, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "slide-up",
    title: "slideUp",
    exports: ["slideUp"],
    summary:
      "Travels up into its resting position over a short offset, animating the y transform and nothing else.",
    usage: usageSnippet({ element: "Section", exportName: "slideUp" }),
    targets: targetRows("slideUp", slideUp, { y: "travel.sm → rest.y" }),
    transition: [
      ...transitionRows("slideUp", slideUp, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "slide-down",
    title: "slideDown",
    exports: ["slideDown"],
    summary:
      "Starts above its resting position and settles down into place, animating the y transform and nothing else.",
    usage: usageSnippet({ element: "Section", exportName: "slideDown" }),
    targets: targetRows("slideDown", slideDown, { y: "-travel.sm → rest.y" }),
    transition: [
      ...transitionRows("slideDown", slideDown, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "slide-left",
    title: "slideLeft",
    exports: ["slideLeft"],
    summary:
      "Enters from the right and travels leftward into rest, animating the x transform and nothing else.",
    usage: usageSnippet({ element: "Section", exportName: "slideLeft" }),
    targets: targetRows("slideLeft", slideLeft, { x: "travel.sm → rest.x" }),
    transition: [
      ...transitionRows("slideLeft", slideLeft, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "slide-right",
    title: "slideRight",
    exports: ["slideRight"],
    summary:
      "Enters from the left and travels rightward into rest, animating the x transform and nothing else.",
    usage: usageSnippet({ element: "Section", exportName: "slideRight" }),
    targets: targetRows("slideRight", slideRight, { x: "-travel.sm → rest.x" }),
    transition: [
      ...transitionRows("slideRight", slideRight, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "zoom-in",
    title: "zoomIn",
    exports: ["zoomIn"],
    summary:
      "Scales up from slightly smaller than rest until it settles at full size, animating scale and nothing else.",
    usage: usageSnippet({ element: "Section", exportName: "zoomIn" }),
    targets: targetRows("zoomIn", zoomIn, { scale: "zoom.in → rest.scale" }),
    transition: [
      ...transitionRows("zoomIn", zoomIn, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "zoom-out",
    title: "zoomOut",
    exports: ["zoomOut"],
    summary:
      "Eases down from slightly larger than rest to full size, reading as a recede rather than a growth.",
    usage: usageSnippet({ element: "Section", exportName: "zoomOut" }),
    targets: targetRows("zoomOut", zoomOut, { scale: "zoom.out → rest.scale" }),
    transition: [
      ...transitionRows("zoomOut", zoomOut, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "stagger",
    title: "stagger",
    exports: ["staggerParent", "staggerChild"],
    summary:
      "A pair that lands a list one item at a time: staggerParent times the sequence, staggerChild plays each item. The parent animates nothing of its own — it names the hidden and visible variants its children inherit and the step between them. The child carries the opacity and y, and needs a parent above it.",
    usage: staggerUsage,
    targets: variantTargetRows("staggerChild", staggerChild, {
      opacity: "fade.from → fade.to",
      y: "travel.sm → rest.y",
    }),
    transition: [
      ...variantTransitionRows("staggerParent", staggerParent, {
        staggerChildren: "staggerStep",
      }),
      ...variantTransitionRows("staggerChild", staggerChild, {
        duration: "duration.fast",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "blur-in",
    title: "blurIn",
    exports: ["blurIn"],
    summary:
      "Resolves a blur filter to zero while fading in from transparent, so the content settles into focus instead of travelling from a direction.",
    usage: usageSnippet({ element: "Section", exportName: "blurIn" }),
    targets: targetRows("blurIn", blurIn, {
      opacity: "fade.from → fade.to",
      filter: "blur.from → blur.to",
    }),
    transition: [
      ...transitionRows("blurIn", blurIn, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "pulse-glow",
    title: "pulseGlow",
    exports: ["pulseGlow"],
    summary:
      "Fades in from transparent and scales up from just under rest while a drop-shadow halo swells, falls away and swells back, settling lit rather than dark. The halo is drawn in currentColor, so it takes the colour the element already has and needs no palette from this engine. The pulse repeats a fixed number of times instead of looping, because the halo is a filter and a reduced-motion preference does not cut filters short. Hovering swells the element past full size on its own press-length transition.",
    usage: usageSnippet({ element: "Section", exportName: "pulseGlow" }),
    targets: targetRows("pulseGlow", pulseGlow, {
      opacity: "fade.from → fade.to",
      scale: "zoom.in → rest.scale",
      filter: "glow.from → glow.to",
    }),
    transition: [
      ...transitionRows("pulseGlow", pulseGlow, {
        duration: "duration.base",
        ease: "ease",
        filter: "duration.pulse, ease, pulseRepeat",
      }),
      ...viewportRows,
    ],
  },
  {
    slug: "tilt-hover",
    title: "tiltHover",
    exports: ["tiltHover"],
    summary:
      "Scales up into rest on entry, then tips a few degrees off square and swells past full size while hovered, and compresses to the press scale on tap. Both interactive states run on their own press-length transition, so the feedback lands under the pointer rather than at entrance speed. The entrance itself is the same scale-up zoomIn plays; the tilt and the press are what this preset adds.",
    usage: usageSnippet({ element: "Section", exportName: "tiltHover" }),
    targets: targetRows("tiltHover", tiltHover, {
      scale: "zoom.in → rest.scale",
    }),
    transition: [
      ...transitionRows("tiltHover", tiltHover, {
        duration: "duration.base",
        ease: "ease",
      }),
      ...viewportRows,
    ],
  },
] satisfies PresetEntry[];

type CoveredName = (typeof presets)[number]["exports"][number];

// A gap here is a real type error, not prose: the tuple names the export missing from every entry's `exports`.
type PresetCoverage = [PresetName] extends [CoveredName]
  ? true
  : ["missing preset coverage for", Exclude<PresetName, CoveredName>];

export const presetCoverage: PresetCoverage = true;

export function getPreset(slug: string): PresetEntry | undefined {
  return presets.find((preset) => preset.slug === slug);
}

const META_DESCRIPTION_MAX = 160;

export function firstSentence(summary: string): string {
  return summary.match(/^[^.]+\./)?.[0] ?? summary;
}

// Whole sentences only, so a search result or a social card never ends mid-thought.
export function metaDescription(summary: string): string {
  const sentences = summary.match(/[^.]+\./g) ?? [summary];
  let description = firstSentence(summary).trim();

  for (const sentence of sentences.slice(1)) {
    const extended = `${description} ${sentence.trim()}`;
    if (extended.length > META_DESCRIPTION_MAX) break;
    description = extended;
  }

  return description;
}

// Every slug is also a registry item name; build-registry.mjs asserts the two lists match, so
// this cannot resolve to a URL that 404s.
export function presetInstallCommand(preset: PresetEntry): string {
  return registryCommand(preset.slug);
}

export type NavItem = { title: string; href: string };
export type NavGroup = { title: string; items: NavItem[] };

const navLink = (preset: PresetEntry): NavItem => ({
  title: preset.title,
  href: `/components/${preset.slug}`,
});

export const docsNav: NavGroup[] = [
  {
    title: "Getting started",
    items: [
      { title: "Overview", href: "/components#overview" },
      { title: "Setup", href: "/components#setup" },
      { title: "Usage", href: "/components#usage" },
      { title: "Customisation", href: "/components#customisation" },
      { title: "Your own presets", href: "/components#authoring" },
      { title: "Presets", href: "/components#catalog" },
    ],
  },
  {
    title: "Presets",
    items: presets.map(navLink),
  },
];
