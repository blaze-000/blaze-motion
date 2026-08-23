import { RiArrowRightLine } from "@remixicon/react";
import Link from "next/link";
import { CtaPanel } from "@/components/sections/cta-panel";
import { CornerKeyframeField } from "@/components/sections/keyframe-field";
import { buttonVariants } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-paper-2">
      <CornerKeyframeField />
      <div className="relative z-10 container gutter-x section-y-loose">
        <CtaPanel>
          <h2 className="text-h2 text-balance">
            Read the config before you paste it.
          </h2>
          <div className="flex justify-center">
            <Link href="/components" className={buttonVariants({ size: "lg" })}>
              Browse the components
              <RiArrowRightLine aria-hidden />
            </Link>
          </div>
        </CtaPanel>
      </div>
    </section>
  );
}
