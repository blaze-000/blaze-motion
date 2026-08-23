"use client";

import { RiRefreshLine } from "@remixicon/react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function PreviewFrame({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);

  return (
    <Card className="gap-0 py-0 shadow-card">
      <div className="flex justify-end border-b border-line p-2">
        <Button
          variant="ghost"
          size="sm"
          className="h-11 md:h-9"
          onClick={() => setRun((value) => value + 1)}
        >
          <RiRefreshLine />
          Replay
        </Button>
      </div>
      {/* Incrementing the key remounts the demo, which resets the entrance honestly instead of re-triggering it. */}
      <CardContent
        key={run}
        className="flex min-h-72 items-center justify-center bg-paper-2 px-6 py-6 md:min-h-80 md:px-10 md:py-10"
      >
        {children}
      </CardContent>
    </Card>
  );
}
