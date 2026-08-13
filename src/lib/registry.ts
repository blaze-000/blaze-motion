import type { ComponentType } from "react";
import { FadeUpDemo } from "@/components/demos/fade-up-demo";
import { RiseDemo } from "@/components/demos/rise-demo";
import {
  fadeUp,
  rise,
  type TargetPreset,
  type VariantPreset,
  viewport,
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

export type CompanionEntry = {
  name: PresetName;
  summary: string;
  demo: Demo;
  targets: TargetRow[];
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
      "The headline entrance. Content fades in while travelling up into place as it enters the viewport.",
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
      name: "rise",
      summary:
        "The at-fold companion. Shorter travel, no opacity gate — the only entrance permitted above the fold.",
      demo: { component: RiseDemo, file: "rise-demo.tsx" },
      targets: targetRows(rise, { y: "travel.sm → rest.y" }),
    },
  },
] satisfies PresetEntry[];

type DocumentedName =
  | (typeof presets)[number]["name"]
  | NonNullable<(typeof presets)[number]["companion"]>["name"];

export const undocumentedPresets = {
  staggerParent:
    "Animates the landing page only. DEC-008 lands primitives one at a time, so it documents on its own card.",
  staggerChild:
    "Half of staggerParent — it documents when staggerParent documents.",
} satisfies Record<Exclude<PresetName, DocumentedName>, string>;

export function getPreset(slug: string): PresetEntry | undefined {
  return presets.find((preset) => preset.slug === slug);
}

export function usageSnippet(entry: { name: string; element: string }) {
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
