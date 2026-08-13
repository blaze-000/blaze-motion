import { CodeBlock } from "@/components/docs/code-block";
import { Div, fadeUp, H2, P, rise } from "@/lib/motion";
import { installCommand } from "@/lib/registry";

const usage = `import { fadeUp, rise, Section } from "@/lib/motion";

export function Home() {
  return (
    <>
      <Section {...rise}>
        <h1>Above the fold: transform only, no opacity gate.</h1>
      </Section>

      <Section {...fadeUp} className="grid gap-6 md:grid-cols-3">
        <FeatureCard />
        <FeatureCard />
        <FeatureCard />
      </Section>
    </>
  );
}`;

export function InstallSection() {
  return (
    <section className="border-t py-20 md:py-24">
      <div className="mx-auto w-full max-w-primary px-4">
        <H2 {...rise} className="text-2xl font-semibold tracking-tight">
          One command, then you just use it.
        </H2>
        <P
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          The files land in your repo through a shadcn registry. There is no
          package to depend on and nothing to import from us — you import from
          your own paths.
        </P>
        <Div {...fadeUp} className="mt-8">
          <CodeBlock code={installCommand} lang="bash" />
        </Div>
        <Div {...fadeUp} className="mt-4">
          <CodeBlock code={usage} />
        </Div>
        <P
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          That is the whole API. A preset is a plain object you spread onto an
          element the markup already has, so there is no wrapper to nest and
          anything you write after the spread wins.
        </P>
      </div>
    </section>
  );
}
