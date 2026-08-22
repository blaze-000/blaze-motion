"use client";

import { g as MotionG } from "motion/react-m";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type MascotLayerProps = ComponentProps<typeof MotionG>;

type MotionMascotProps = {
  width?: number;
  className?: string;
  bodyProps?: MascotLayerProps;
  ghostNearProps?: MascotLayerProps;
  ghostFarProps?: MascotLayerProps;
};

export function MotionMascot({
  width = 128,
  className,
  bodyProps,
  ghostNearProps,
  ghostFarProps,
}: MotionMascotProps) {
  return (
    <svg
      viewBox="0 0 140 160"
      width={width}
      height={(width * 160) / 140}
      aria-hidden="true"
      className={cn("block", className)}
    >
      <MotionG {...ghostFarProps}>
        <g transform="translate(-32,32)">
          <rect
            x="53"
            y="41"
            width="66"
            height="66"
            rx="16"
            transform="rotate(45 86 74)"
            strokeWidth="6"
            opacity=".28"
            className="fill-none stroke-blaze-2"
          />
        </g>
      </MotionG>
      <MotionG {...ghostNearProps}>
        <g transform="translate(-16,16)">
          <rect
            x="53"
            y="41"
            width="66"
            height="66"
            rx="16"
            transform="rotate(45 86 74)"
            strokeWidth="6"
            opacity=".55"
            className="fill-none stroke-blaze-2"
          />
        </g>
      </MotionG>
      <MotionG {...bodyProps}>
        <g className="animate-mascot-drift">
          <rect
            x="53"
            y="41"
            width="66"
            height="66"
            rx="16"
            transform="rotate(45 86 74)"
            strokeWidth="6"
            className="fill-card stroke-blaze-2"
          />
          <circle
            cx="71"
            cy="76"
            r="9"
            opacity=".30"
            className="fill-blaze-2"
          />
          <circle
            cx="107"
            cy="76"
            r="9"
            opacity=".30"
            className="fill-blaze-2"
          />
          <ellipse cx="79" cy="65" rx="6" ry="8" className="fill-ink" />
          <ellipse cx="99" cy="65" rx="6" ry="8" className="fill-ink" />
          <circle cx="81" cy="62" r="2.2" className="fill-card" />
          <circle cx="101" cy="62" r="2.2" className="fill-card" />
          <path
            d="M81 80 Q89 89 97 80"
            strokeWidth="5"
            strokeLinecap="round"
            className="fill-none stroke-ink"
          />
        </g>
      </MotionG>
    </svg>
  );
}
