import type { ComponentType } from "react";
import { FadeDownDemo } from "@/components/demos/fade-down-demo";
import { FadeLeftDemo } from "@/components/demos/fade-left-demo";
import { FadeRightDemo } from "@/components/demos/fade-right-demo";
import { FadeUpDemo } from "@/components/demos/fade-up-demo";
import { SlideDownDemo } from "@/components/demos/slide-down-demo";
import { SlideLeftDemo } from "@/components/demos/slide-left-demo";
import { SlideRightDemo } from "@/components/demos/slide-right-demo";
import { SlideUpDemo } from "@/components/demos/slide-up-demo";
import { StaggerDemo } from "@/components/demos/stagger-demo";
import { ZoomInDemo } from "@/components/demos/zoom-in-demo";
import { ZoomOutDemo } from "@/components/demos/zoom-out-demo";
import {
  fadeDown,
  fadeLeft,
  fadeRight,
  fadeUp,
  slideDown,
  slideLeft,
  slideRight,
  slideUp,
  staggerChild,
  staggerParent,
  type TargetPreset,
  type VariantPreset,
  viewport,
  zoomIn,
  zoomOut,
} from "@/lib/motion";
import { SITE_URL } from "@/lib/seo";

type EngineModule = typeof import("@/lib/motion/presets");

export type PresetName = {
  [K in keyof EngineModule]: EngineModule[K] extends
    | TargetPreset
    | VariantPreset
    ? K
    : never;
}[keyof EngineModule];

export const REGISTRY_ITEM = "motion";

export const installCommand = `npx shadcn@latest add ${SITE_URL}/r/${REGISTRY_ITEM}.json`;

export type TargetRow = {
  key: string;
  initial: string;
  inView: string;
  source: string;
};

export type ConfigRow = { key: string; value: string; source: string };

export type Demo = { component: ComponentType; file: string };

export type CompanionEntry =
  | {
      role: "at-fold";
      name: PresetName;
      summary: string;
      demo: Demo;
      targets: TargetRow[];
    }
  | {
      role: "other-half";
      name: PresetName;
      element: string;
      summary: string;
      targets: TargetRow[];
      transition: ConfigRow[];
    };

export type PresetEntry = {
  slug: string;
  name: PresetName;
  element: string;
  summary: string;
  demo: Demo;
  targets: TargetRow[];
  transition: ConfigRow[];
  companion: CompanionEntry | null;
};

const asRecord = (value: unknown) => (value ?? {}) as Record<string, unknown>;

function targetRows(
  preset: TargetPreset,
  sources: Record<string, string>,
): TargetRow[] {
  const initial = asRecord(preset.initial);
  const inView = asRecord(preset.whileInView);

  return Object.keys(initial).map((key) => ({
    key,
    initial: String(initial[key]),
    inView: String(inView[key]),
    source: sources[key] ?? "—",
  }));
}

function transitionRows(
  preset: TargetPreset,
  sources: Record<string, string>,
): ConfigRow[] {
  return Object.entries(asRecord(preset.transition)).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
    source: sources[key] ?? "—",
  }));
}

function variantTargetRows(
  preset: VariantPreset,
  sources: Record<string, string>,
): TargetRow[] {
  const hidden = asRecord(preset.variants.hidden);
  const visible = asRecord(preset.variants.visible);

  return Object.keys(hidden).map((key) => ({
    key,
    initial: String(hidden[key]),
    inView: String(visible[key]),
    source: sources[key] ?? "—",
  }));
}

function variantTransitionRows(
  preset: VariantPreset,
  sources: Record<string, string>,
): ConfigRow[] {
  const visible = asRecord(preset.variants.visible);

  return Object.entries(asRecord(visible.transition)).map(([key, value]) => ({
    key,
    value: JSON.stringify(value),
    source: sources[key] ?? "—",
  }));
}

const viewportRows: ConfigRow[] = Object.entries(asRecord(viewport)).map(
  ([key, value]) => ({
    key: `viewport.${key}`,
    value: JSON.stringify(value),
    source: "viewport",
  }),
);

export const presets = [
  {
    slug: "fade-up",
    name: "fadeUp",
    element: "Section",
    summary:
      "The headline entrance. Content fades in while travelling up into place as it enters the viewport, and the opacity key ships it invisible, so keep it below the fold.",
    demo: { component: FadeUpDemo, file: "fade-up-demo.tsx" },
    targets: targetRows(fadeUp, {
      opacity: "fade.from → fade.to",
      y: "travel.md → rest.y",
    }),
    transition: [
      ...transitionRows(fadeUp, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: {
      role: "at-fold",
      name: "slideUp",
      summary:
        "The at-fold companion to fadeUp. Shorter travel, no opacity gate — the server-rendered text is legible before hydration.",
      demo: { component: SlideUpDemo, file: "slide-up-demo.tsx" },
      targets: targetRows(slideUp, { y: "travel.sm → rest.y" }),
    },
  },
  {
    slug: "fade-down",
    name: "fadeDown",
    element: "Section",
    summary:
      "Starts above rest and fades in on the way down, which reads well for panels that belong to something overhead. It carries an opacity key, so it belongs below the fold.",
    demo: { component: FadeDownDemo, file: "fade-down-demo.tsx" },
    targets: targetRows(fadeDown, {
      opacity: "fade.from → fade.to",
      y: "-travel.md → rest.y",
    }),
    transition: [
      ...transitionRows(fadeDown, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: {
      role: "at-fold",
      name: "slideDown",
      summary:
        "fadeDown without the opacity gate: the same downward settle over a shorter travel, with nothing hidden in the server HTML.",
      demo: { component: SlideDownDemo, file: "slide-down-demo.tsx" },
      targets: targetRows(slideDown, { y: "-travel.sm → rest.y" }),
    },
  },
  {
    slug: "fade-left",
    name: "fadeLeft",
    element: "Section",
    summary:
      "Enters from the right and fades leftward into rest, suiting content that should read as arriving from off the right edge. Opacity-gated, so never at the fold.",
    demo: { component: FadeLeftDemo, file: "fade-left-demo.tsx" },
    targets: targetRows(fadeLeft, {
      opacity: "fade.from → fade.to",
      x: "travel.md → rest.x",
    }),
    transition: [
      ...transitionRows(fadeLeft, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: {
      role: "at-fold",
      name: "slideLeft",
      summary:
        "The horizontal entrance in a form that survives JavaScript never arriving: a shorter leftward travel and no opacity key.",
      demo: { component: SlideLeftDemo, file: "slide-left-demo.tsx" },
      targets: targetRows(slideLeft, { x: "travel.sm → rest.x" }),
    },
  },
  {
    slug: "fade-right",
    name: "fadeRight",
    element: "Section",
    summary:
      "The mirror of fadeLeft — it starts to the left and fades rightward into rest. Same opacity gate, same below-the-fold restriction.",
    demo: { component: FadeRightDemo, file: "fade-right-demo.tsx" },
    targets: targetRows(fadeRight, {
      opacity: "fade.from → fade.to",
      x: "-travel.md → rest.x",
    }),
    transition: [
      ...transitionRows(fadeRight, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: {
      role: "at-fold",
      name: "slideRight",
      summary:
        "The rightward transform-only entrance. Use it wherever fadeRight would otherwise sit above the fold.",
      demo: { component: SlideRightDemo, file: "slide-right-demo.tsx" },
      targets: targetRows(slideRight, { x: "-travel.sm → rest.x" }),
    },
  },
  {
    slug: "zoom-in",
    name: "zoomIn",
    element: "Section",
    summary:
      "Settles up from a slightly smaller scale to rest. Scale is a transform, so there is no opacity key and the element ships painted — safe above the fold.",
    demo: { component: ZoomInDemo, file: "zoom-in-demo.tsx" },
    targets: targetRows(zoomIn, { scale: "zoom.in → rest.scale" }),
    transition: [
      ...transitionRows(zoomIn, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: null,
  },
  {
    slug: "zoom-out",
    name: "zoomOut",
    element: "Section",
    summary:
      "Eases down from a slightly larger scale to rest, reading as a recede rather than a growth. Transform only, so it is safe above the fold too.",
    demo: { component: ZoomOutDemo, file: "zoom-out-demo.tsx" },
    targets: targetRows(zoomOut, { scale: "zoom.out → rest.scale" }),
    transition: [
      ...transitionRows(zoomOut, { duration: "duration.base", ease: "ease" }),
      ...viewportRows,
    ],
    companion: null,
  },
  {
    slug: "stagger",
    name: "staggerParent",
    element: "Ul",
    summary:
      "A list that lands one item at a time. staggerParent animates nothing itself — it names the hidden and visible variants its children inherit, and the step between them. staggerChild is the other half, and it is the opacity-gated one, so the list belongs below the fold.",
    demo: { component: StaggerDemo, file: "stagger-demo.tsx" },
    targets: variantTargetRows(staggerParent, {}),
    transition: [
      ...variantTransitionRows(staggerParent, {
        staggerChildren: "staggerStep",
      }),
      ...viewportRows,
    ],
    companion: {
      role: "other-half",
      name: "staggerChild",
      element: "Li",
      summary:
        "The half that moves. staggerChild carries no initial and no whileInView of its own — the parent's variant drives it — so spreading it on an element with no staggerParent above it does nothing at all. Its hidden variant sets opacity to fade.from, which is an opacity gate the fade / slide / zoom prefixes are supposed to advertise and this name does not. Its timing is duration.fast, not the duration.base every target preset shares.",
      targets: variantTargetRows(staggerChild, {
        opacity: "fade.from → fade.to",
        y: "travel.sm → rest.y",
      }),
      transition: variantTransitionRows(staggerChild, {
        duration: "duration.fast",
        ease: "ease",
      }),
    },
  },
] satisfies PresetEntry[];

type DocumentedName =
  | (typeof presets)[number]["name"]
  | NonNullable<(typeof presets)[number]["companion"]>["name"];

// Deliberately empty: this satisfies constraint fails if any exported preset lacks a doc entry.
// Deleting this removes the only check that enforces documentation coverage.
export const undocumentedPresets = {} satisfies Record<
  Exclude<PresetName, DocumentedName>,
  string
>;

export function getPreset(slug: string): PresetEntry | undefined {
  return presets.find((preset) => preset.slug === slug);
}

export function usageSnippet(entry: {
  name: string;
  element: string;
  companion: CompanionEntry | null;
}) {
  const companion = entry.companion;

  if (companion?.role === "other-half") {
    const imported = [
      entry.element,
      companion.element,
      entry.name,
      companion.name,
    ]
      .sort((left, right) => left.localeCompare(right))
      .join(", ");

    return `import { ${imported} } from "@/lib/motion";

export function Features() {
  return (
    <${entry.element} {...${entry.name}} className="grid gap-6 md:grid-cols-3">
      {features.map((feature) => (
        <${companion.element} key={feature.title} {...${companion.name}}>
          <FeatureCard title={feature.title} />
        </${companion.element}>
      ))}
    </${entry.element}>
  );
}`;
  }

  return `import { ${entry.element}, ${entry.name} } from "@/lib/motion";

export function Features() {
  return (
    <${entry.element} {...${entry.name}} className="grid gap-6 md:grid-cols-3">
      <FeatureCard title="Copy, do not install" />
      <FeatureCard title="One file you own" />
      <FeatureCard title="No wrappers" />
    </${entry.element}>
  );
}`;
}

export type NavItem = { title: string; href: string };
export type NavGroup = { title: string; items: NavItem[] };

export const docsNav: NavGroup[] = [
  {
    title: "Getting started",
    items: [
      { title: "Overview", href: "/components" },
      { title: "Setup", href: "/components#setup" },
      { title: "Usage", href: "/components#usage" },
      { title: "Customisation", href: "/components#customisation" },
    ],
  },
  {
    title: "Presets",
    items: presets.map((preset) => ({
      title: preset.name,
      href: `/components/${preset.slug}`,
    })),
  },
];
