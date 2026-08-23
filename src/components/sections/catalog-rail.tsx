"use client";

import { useScroll } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useScrollMotionEnabled } from "@/components/sections/use-scroll-motion-enabled";
import { Div } from "@/lib/motion";

export function CatalogRail({ children }: { children: ReactNode }) {
  const band = useRef<HTMLDivElement>(null);
  const animate = useScrollMotionEnabled();
  const { scrollYProgress } = useScroll({
    target: band,
    offset: ["start center", "end center"],
  });

  return (
    <div
      ref={band}
      className="mt-12 xl:grid xl:grid-cols-[auto_minmax(0,1fr)] xl:gap-8"
    >
      <div className="hidden w-0.5 rounded-full bg-line xl:block">
        <Div
          style={{ scaleY: animate ? scrollYProgress : 0 }}
          className="h-full w-full origin-top rounded-full bg-blaze-2"
        />
      </div>
      <div className="flex min-w-0 flex-col gap-12">{children}</div>
    </div>
  );
}
