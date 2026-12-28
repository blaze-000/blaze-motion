import {
  RiArrowRightLine,
  RiCompass3Line,
  RiEqualizerLine,
  RiHome4Line,
} from "@remixicon/react";
import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="container gutter-x section-y flex flex-1 items-center justify-center">
      <Card className="w-full max-w-2xl border-line bg-card p-8 shadow-card sm:p-10">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-xs font-semibold text-blaze-text">
          404 — NOT FOUND
        </span>
        <h1 className="mt-4 text-h1 text-balance">
          Nothing lives at this route.
        </h1>
        <p className="mt-4 max-w-xl text-lead text-pretty text-ink-soft">
          The page or preset you asked for isn&apos;t here. Jump back to the
          landing page, browse the preset catalog, or open the Config Studio.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
            <RiHome4Line aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/components"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <RiCompass3Line aria-hidden="true" />
            Browse presets
          </Link>
          <Link
            href="/config-generator"
            className={cn(buttonVariants({ variant: "clip", size: "lg" }))}
          >
            <RiEqualizerLine aria-hidden="true" />
            Config Studio
            <RiArrowRightLine aria-hidden="true" />
          </Link>
        </div>
      </Card>
    </section>
  );
}
