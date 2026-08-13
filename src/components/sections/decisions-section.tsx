import {
  fadeUp,
  H2,
  Li,
  P,
  staggerChild,
  staggerParent,
  Ul,
} from "@/lib/motion";

const decisions = [
  {
    title: "config.ts is yours",
    body: "Every tunable number lives in one file. An update overwrites the rest of the folder and never that one, which is what gives a copy-paste library an upgrade path.",
  },
  {
    title: "Presets are plain objects",
    body: "No wrapper components, not even one that renders no DOM node. Spread order is the override mechanism, so the entire motion API stays open at the call site.",
  },
  {
    title: "A Server Component can import it",
    body: 'The barrel carries no "use client". The client boundary is exactly elements.ts and provider.tsx, and both files say so in their header.',
  },
  {
    title: "The prefix tells you what is safe above the fold",
    body: "The fade presets write opacity:0 into the SSR HTML, so above the fold you use a slide or zoom preset: transform only, no opacity gate. staggerChild is opacity-gated the same way despite carrying no fade/slide/zoom prefix, so it belongs below the fold too. That call is made once, here, instead of per project.",
  },
  {
    title: "The feature bundle stays lazy",
    body: 'LazyMotion in strict mode with a lazily imported loader, so it never lands in the critical chunk. reducedMotion="user" is already on.',
  },
  {
    title: "The engine imports nothing from your app",
    body: "No ui components, no utils, no aliases into site code. That is what makes it paste-able into a repo it has never seen.",
  },
];

export function DecisionsSection() {
  return (
    <section className="border-t py-20 md:py-24">
      <div className="mx-auto w-full max-w-primary px-4">
        <H2 {...fadeUp} className="text-2xl font-semibold tracking-tight">
          Six decisions you stop making.
        </H2>
        <P
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          A wrapper component would have to make these calls for you, inside
          code you cannot see. They are settled in the files you install
          instead, so every one of them is visible in the source rather than
          buried in a build step.
        </P>
        <Ul {...staggerParent} className="mt-8 grid gap-4 md:grid-cols-2">
          {decisions.map((decision) => (
            <Li
              key={decision.title}
              {...staggerChild}
              className="rounded-xl border bg-background p-6"
            >
              <h3 className="text-base font-medium">{decision.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {decision.body}
              </p>
            </Li>
          ))}
        </Ul>
      </div>
    </section>
  );
}
