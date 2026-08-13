import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Div, H1, P, rise, staggerStep, withDelay } from "@/lib/motion";

export function HeroSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-primary px-4">
        <P {...rise} className="font-mono text-sm text-muted-foreground">
          blaze-motion
        </P>
        <H1
          {...withDelay(rise, staggerStep)}
          className="mt-4 max-w-4xl text-h1"
        >
          One motion config, not one per project.
        </H1>
        <P
          {...withDelay(rise, staggerStep * 2)}
          className="mt-6 max-w-2xl text-lg leading-7 text-muted-foreground"
        >
          Every time a design is finished, the reveal animation still needs a
          provider, a preset file and a dozen numbers nobody writes down. This
          is that setup, decided once and installed with one command. After
          that, you just use it.
        </P>
        <Div
          {...withDelay(rise, staggerStep * 3)}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Link href="/components" className={buttonVariants({ size: "lg" })}>
            Get started
          </Link>
          <Link
            href="/components/fade-up"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            See fadeUp
          </Link>
        </Div>
      </div>
    </section>
  );
}
