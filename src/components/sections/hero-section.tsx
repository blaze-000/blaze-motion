import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Div, H1, P, staggerStep, withDelay } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function HeroSection() {
  return (
    <section className="py-20 md:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-primary px-4">
        <P {...slideUp} className="font-mono text-sm text-muted-foreground">
          blaze-motion
        </P>
        <H1
          {...withDelay(slideUp, staggerStep)}
          className="mt-4 max-w-4xl text-h1"
        >
          Your markup doesn&apos;t change shape.
        </H1>
        <P
          {...withDelay(slideUp, staggerStep * 2)}
          className="mt-6 max-w-2xl text-lg leading-7 text-muted-foreground"
        >
          Animation values usually live inline, written out again at every
          element that needs them, and they drift. Here they are plain objects
          you spread onto the markup you already wrote. Same tag, same tree, one
          more line — and the numbers live in one file you own.
        </P>
        <Div
          {...withDelay(slideUp, staggerStep * 3)}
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
