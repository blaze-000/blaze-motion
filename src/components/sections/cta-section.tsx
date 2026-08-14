import { RiArrowRightLine } from "@remixicon/react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Div, H2, P } from "@/lib/motion";
import { fadeUp } from "@/lib/motion/presets/fade-up";

export function CtaSection() {
  return (
    <section className="border-t py-20 md:py-24">
      <div className="mx-auto w-full max-w-primary px-4">
        <H2
          {...fadeUp}
          className="max-w-2xl text-2xl font-semibold tracking-tight"
        >
          Read the config before you paste it.
        </H2>
        <P
          {...fadeUp}
          className="mt-6 max-w-2xl text-sm leading-6 text-muted-foreground"
        >
          Every preset, the value it reads from config.ts, the two ways to apply
          one, and the three places you can change it — on one page.
        </P>
        <Div {...fadeUp} className="mt-8">
          <Link href="/components" className={buttonVariants({ size: "lg" })}>
            Browse the components
            <RiArrowRightLine aria-hidden />
          </Link>
        </Div>
      </div>
    </section>
  );
}
