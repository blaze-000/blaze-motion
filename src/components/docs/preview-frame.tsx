"use client";

import { RiRefreshLine } from "@remixicon/react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";

export function PreviewFrame({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);

  return (
    <div className="overflow-hidden rounded-xl border bg-background">
      <div className="flex justify-end border-b p-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setRun((value) => value + 1)}
        >
          <RiRefreshLine />
          Replay
        </Button>
      </div>
      {/* Incrementing the key remounts the demo, which resets the entrance honestly instead of re-triggering it. */}
      <div
        key={run}
        className="flex min-h-72 items-center justify-center p-6 md:min-h-80 md:p-10"
      >
        {children}
      </div>
    </div>
  );
}
