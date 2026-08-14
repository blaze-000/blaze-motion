import { readFile } from "node:fs/promises";
import path from "node:path";

export const providerSnippet = `import type { ReactNode } from "react";
import { MotionProvider } from "@/lib/motion";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}`;

export const fadeUpSnippet = `import { Section } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";

export function Pricing() {
  return (
    <Section {...fadeUp} className="grid gap-6 md:grid-cols-3">
      <PlanCard plan="Starter" />
      <PlanCard plan="Team" />
      <PlanCard plan="Scale" />
    </Section>
  );
}`;

const CONFIG_FILE = "src/lib/motion/config.ts";
const CONFIG_HEADER =
  "// lib/motion/config.ts — yours. An update never overwrites it.";

export async function getConfigSnippet(): Promise<string> {
  const source = await readFile(path.join(process.cwd(), CONFIG_FILE), "utf8");
  const body = source.replace(/^(\/\/[^\n]*\n)+\n*/, "");
  return `${CONFIG_HEADER}\n${body}`.trim();
}

export const overrideSnippet = `import { Section } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";

export function Hero() {
  return (
    <Section {...fadeUp} transition={{ duration: 1.2, ease: "easeOut" }}>
      <h2>Slower, just here</h2>
    </Section>
  );
}`;

const MIGRATION_FILE = "public/r/config-migration.json";

export type ConfigAddition = { token: string | null; source: string };

export type ConfigMigration = {
  target: string;
  additions: ConfigAddition[];
};

function toAddition(value: unknown): ConfigAddition {
  const { token, source } = (value ?? {}) as Partial<ConfigAddition>;
  if (
    typeof source !== "string" ||
    (token !== null && typeof token !== "string")
  ) {
    throw new Error(
      `${MIGRATION_FILE} carries an addition with no source — the update section would render an empty block in place of the lines to paste.`,
    );
  }
  return { token, source };
}

// Read off the generated artefact so the update section cannot drift from what the build ships.
export async function getConfigMigration(): Promise<ConfigMigration> {
  const parsed = JSON.parse(
    await readFile(path.join(process.cwd(), MIGRATION_FILE), "utf8"),
  ) as Partial<ConfigMigration> | null;

  if (typeof parsed?.target !== "string" || !Array.isArray(parsed.additions)) {
    throw new Error(
      `${MIGRATION_FILE} is missing target or additions — the update section would name no file and claim nothing is pending.`,
    );
  }

  return {
    target: parsed.target,
    additions: parsed.additions.map(toAddition),
  };
}

export function configAdditionsSnippet(additions: ConfigAddition[]): string {
  return additions.map((addition) => addition.source).join("\n\n");
}

export const delaySnippet = `import { H1, P, staggerStep, withDelay } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function Hero() {
  return (
    <section>
      <P {...slideUp}>blaze-motion</P>
      <H1 {...withDelay(slideUp, staggerStep)}>
        Your markup does not change shape.
      </H1>
      <P {...withDelay(slideUp, staggerStep * 2)}>
        Spread onto the elements you already wrote.
      </P>
    </section>
  );
}`;

export const customPresetSnippet = `import {
  type TargetPreset,
  duration,
  ease,
  rest,
  travel,
  viewport,
} from "@/lib/motion";

export const tiltIn: TargetPreset = {
  initial: { x: -travel.md, rotate: -3 },
  whileInView: { x: rest.x, rotate: 0 },
  viewport,
  transition: { duration: duration.base, ease },
};`;

export const runtimeInstallSnippet = `npm i motion@^13`;
