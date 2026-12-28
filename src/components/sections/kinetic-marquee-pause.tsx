"use client";

import { RiPauseFill, RiPlayFill } from "@remixicon/react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";

export function MarqueePause({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);

  return (
    <div data-paused={paused || undefined} className="group/marquee relative">
      <Button
        variant="clip"
        size="icon-lg"
        aria-pressed={paused}
        aria-label={
          paused
            ? "Play the scrolling preset banner"
            : "Pause the scrolling preset banner"
        }
        onClick={() => setPaused((current) => !current)}
        className="absolute top-1/2 right-3 z-20 -translate-y-1/2 border border-line bg-paper/95 shadow-sm motion-reduce:hidden sm:right-6"
      >
        {paused ? <RiPlayFill /> : <RiPauseFill />}
      </Button>
      {children}
    </div>
  );
}
