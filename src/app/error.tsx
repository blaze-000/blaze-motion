"use client";

import { RiHome4Line, RiRefreshLine } from "@remixicon/react";
import Link from "next/link";
import { useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="container gutter-x section-y flex flex-1 items-center justify-center">
      <Card className="w-full max-w-2xl border-line bg-card p-8 shadow-card sm:p-10">
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper-2 px-3 py-1 font-mono text-xs font-semibold text-blaze-text">
          RUNTIME ERROR
        </span>
        <h1 className="mt-4 text-h1 text-balance">Something went sideways.</h1>
        <p className="mt-4 max-w-xl text-lead text-pretty text-ink-soft">
          An unexpected error interrupted this view. You can retry rendering
          this segment or head back to the home page.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-xs text-ink-soft">
            Error digest: {error.digest}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <Button type="button" size="lg" onClick={reset}>
            <RiRefreshLine aria-hidden="true" />
            Try again
          </Button>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <RiHome4Line aria-hidden="true" />
            Back home
          </Link>
        </div>
      </Card>
    </section>
  );
}
