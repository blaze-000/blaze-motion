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

const CONFIG_EXPORT = /^export const (\w+)\b/;

export async function getConfigExcerpt(names: string[]): Promise<string> {
  const source = await readFile(path.join(process.cwd(), CONFIG_FILE), "utf8");
  const statements = new Map<string, string[]>();
  let open: string[] | undefined;

  for (const line of source.split("\n")) {
    const declared = CONFIG_EXPORT.exec(line)?.[1];
    if (declared) {
      open = [];
      statements.set(declared, open);
    }
    if (!open) continue;
    open.push(line);
    if (line.trimEnd().endsWith(";")) open = undefined;
  }

  const missing = names.filter((name) => !statements.has(name));
  if (missing.length > 0) {
    throw new Error(
      `snippets: ${CONFIG_FILE} declares no export named ${missing.join(", ")}.`,
    );
  }

  return [...statements]
    .filter(([name]) => names.includes(name))
    .flatMap(([, lines]) => lines)
    .join("\n");
}
