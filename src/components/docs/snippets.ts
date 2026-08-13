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

export const fadeUpSnippet = `import { Section, fadeUp } from "@/lib/motion";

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

export const overrideSnippet = `import { Section, fadeUp } from "@/lib/motion";

export function Hero() {
  return (
    <Section {...fadeUp} transition={{ duration: 1.2, ease: "easeOut" }}>
      <h2>Slower, just here</h2>
    </Section>
  );
}`;

export const derivedSnippet = `// lib/motion-extras.ts — yours, not the engine's
import { type TargetPreset, fadeUp, withDelay } from "@/lib/motion";

export const fadeUpLate: TargetPreset = withDelay(fadeUp, 0.15);`;

export const runtimeInstallSnippet = `npm i motion@^13`;
