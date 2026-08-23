"use client";

import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MotionMascot } from "@/components/brand/motion-mascot";
import { useScrollMotionEnabled } from "@/components/sections/use-scroll-motion-enabled";
import { Card } from "@/components/ui/card";
import { ease } from "@/lib/motion";
import { slideUp } from "@/lib/motion/presets/slide-up";

export function HeroStage() {
  const panel = useRef<HTMLDivElement>(null);
  const animate = useScrollMotionEnabled();
  const { scrollYProgress } = useScroll({
    target: panel,
    offset: ["start start", "end start"],
  });
  const farX = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const nearX = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, 12]);

  return (
    <Card ref={panel} className="gap-6 rounded-2xl p-6 shadow-float lg:p-8">
      <MotionMascot
        width={280}
        className="h-auto w-40 self-end overflow-visible sm:w-48 lg:w-56 xl:w-70"
        ghostFarProps={animate ? { style: { x: farX, y: farY } } : undefined}
        ghostNearProps={animate ? { style: { x: nearX, y: nearY } } : undefined}
        bodyProps={{
          ...slideUp,
          whileHover: { x: 16, y: -16, transition: { duration: 0.24, ease } },
        }}
      />
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
        tabIndex={0}
        aria-label="Usage example"
        className="overflow-x-auto rounded-xl bg-paper-2 px-5 py-4"
      >
        <code className="font-mono text-sm whitespace-nowrap text-ink sm:text-base lg:text-lg xl:text-h3">
          {"<H2 {...fadeUp}>Heading</H2>"}
        </code>
      </section>
    </Card>
  );
}
