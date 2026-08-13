"use client";

import {
  RiCheckLine,
  RiErrorWarningLine,
  RiFileCopyLine,
} from "@remixicon/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CopyState = "idle" | "copied" | "failed";

const LABEL: Record<CopyState, string> = {
  idle: "Copy to clipboard",
  copied: "Copied",
  failed: "Copy failed — select the code and copy manually",
};

const ICON: Record<CopyState, typeof RiFileCopyLine> = {
  idle: RiFileCopyLine,
  copied: RiCheckLine,
  failed: RiErrorWarningLine,
};

export function CopyButton({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 1600);
    return () => clearTimeout(timer);
  }, [state]);

  async function handleCopy() {
    try {
      // Throws on an insecure origin (clipboard is undefined) and on a denied permission.
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  const Icon = ICON[state];

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={LABEL[state]}
      onClick={handleCopy}
      className={cn(
        "text-muted-foreground",
        state === "failed" && "text-destructive",
        className,
      )}
    >
      <Icon />
      <span aria-live="polite" className="sr-only">
        {state === "idle" ? "" : LABEL[state]}
      </span>
    </Button>
  );
}
