"use client";

import { useScroll, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { useScrollMotionEnabled } from "@/components/sections/use-scroll-motion-enabled";
import { Card } from "@/components/ui/card";
import { Div, travel } from "@/lib/motion";

export function CtaPanel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const animate = useScrollMotionEnabled();
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [travel.md, -travel.md]);

  return (
    // The measured element must not be the moved one, or its own transform feeds back
    // into the progress that produced it.
    <div ref={track}>
      <Div style={animate ? { y } : undefined} className="mx-auto max-w-2xl">
        <Card className="gap-8 rounded-2xl p-8 text-center shadow-float md:p-12">
          {children}
        </Card>
      </Div>
    </div>
  );
}
