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

export const configSnippet = `// lib/motion/config.ts — yours. An update never overwrites it.
import type { ViewportOptions } from "motion/react";

type CubicBezier = [number, number, number, number];

export const duration = {
  fast: 0.35,
  base: 0.55,
} as const;

export const travel = { sm: 16, md: 28 } as const;

export const staggerStep = 0.08;

export const ease: CubicBezier = [0.16, 1, 0.3, 1];

export const fade = { from: 0, to: 1 } as const;

export const rest = { y: 0 } as const;

// \`amount\` must be "some", never a number — a numeric threshold leaves a taller-than-viewport
// element stuck at its initial state forever.
export const viewport: ViewportOptions = {
  once: true,
  amount: "some",
  margin: "0px 0px -12% 0px",
};`;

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
