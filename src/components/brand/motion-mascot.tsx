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
      viewBox="0 0 160 160"
      width={width}
      height={width}
      aria-hidden="true"
      className={cn("block overflow-visible", className)}
    >
      <MotionG {...ghostFarProps}>
        <g transform="translate(-24, 20) scale(0.92)" opacity="0.25">
          <ellipse
            cx="80"
            cy="84"
            rx="56"
            ry="24"
            transform="rotate(-15 80 84)"
            strokeWidth="4"
            strokeDasharray="6 8"
            className="fill-none stroke-blaze-2"
          />
          <circle
            cx="80"
            cy="76"
            r="40"
            strokeWidth="5"
            className="fill-none stroke-blaze-2"
          />
          <path d="M74 34 L80 18 L86 34 Z" className="fill-blaze-2" />
        </g>
      </MotionG>

      <MotionG {...ghostNearProps}>
        <g transform="translate(-12, 10) scale(0.96)" opacity="0.55">
          <ellipse
            cx="80"
            cy="84"
            rx="54"
            ry="22"
            transform="rotate(-15 80 84)"
            strokeWidth="4"
            strokeDasharray="10 6"
            className="fill-none stroke-blaze-2"
          />
          <circle
            cx="80"
            cy="76"
            r="42"
            strokeWidth="5"
            className="fill-card stroke-blaze-2"
          />
        </g>
      </MotionG>

      <MotionG {...bodyProps}>
        <g className="animate-mascot-drift">
          <ellipse
            cx="80"
            cy="88"
            rx="54"
            ry="20"
            transform="rotate(-12 80 88)"
            strokeWidth="4"
            className="fill-none stroke-blaze-2 opacity-80"
          />

          <path
            d="M32 76 C20 74, 18 90, 30 96 C38 100, 44 94, 46 86 Z"
            strokeWidth="4"
            className="fill-card stroke-blaze-2"
          />
          <circle cx="28" cy="86" r="3" className="fill-blaze-2" />

          <path
            d="M128 76 C140 74, 142 90, 130 96 C122 100, 116 94, 114 86 Z"
            strokeWidth="4"
            className="fill-card stroke-blaze-2"
          />
          <circle cx="132" cy="86" r="3" className="fill-blaze-2" />

          <rect
            x="36"
            y="36"
            width="88"
            height="80"
            rx="36"
            strokeWidth="5"
            className="fill-card stroke-blaze-2 shadow-soft"
          />

          <g>
            <path
              d="M80 36 L80 18"
              strokeWidth="4"
              strokeLinecap="round"
              className="stroke-blaze-2"
            />
            <polygon
              points="80,6 86,18 74,18"
              className="fill-blaze-1 stroke-blaze-deep stroke-2"
            />
            <circle
              cx="80"
              cy="16"
              r="4"
              className="fill-blaze-1 animate-pulse"
            />
          </g>

          <rect
            x="46"
            y="48"
            width="68"
            height="46"
            rx="20"
            strokeWidth="3"
            className="fill-paper-2 stroke-line"
          />

          <g>
            <ellipse cx="64" cy="68" rx="9" ry="11" className="fill-ink" />
            <circle cx="67" cy="64" r="3.5" className="fill-card" />
            <circle cx="62" cy="73" r="1.8" className="fill-blaze-1" />
          </g>

          <g>
            <ellipse cx="96" cy="68" rx="9" ry="11" className="fill-ink" />
            <circle cx="99" cy="64" r="3.5" className="fill-card" />
            <circle cx="94" cy="73" r="1.8" className="fill-blaze-1" />
          </g>

          <ellipse
            cx="54"
            cy="79"
            rx="5"
            ry="3"
            opacity="0.4"
            className="fill-blaze-2"
          />
          <ellipse
            cx="106"
            cy="79"
            rx="5"
            ry="3"
            opacity="0.4"
            className="fill-blaze-2"
          />

          <path
            d="M72 78 Q80 86 88 78"
            strokeWidth="3.5"
            strokeLinecap="round"
            className="fill-none stroke-ink"
          />

          <circle cx="68" cy="124" r="5" className="fill-blaze-2" />
          <circle
            cx="80"
            cy="128"
            r="6"
            className="fill-blaze-1 shadow-blaze-sm"
          />
          <circle cx="92" cy="124" r="5" className="fill-blaze-2" />
        </g>
      </MotionG>
    </svg>
  );
}
