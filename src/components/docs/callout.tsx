import { RiAlertLine } from "@remixicon/react";
import type { ReactNode } from "react";

export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-xl border bg-secondary/40 p-4 text-sm leading-6 text-muted-foreground">
      <RiAlertLine aria-hidden className="mt-0.5 size-4 shrink-0" />
      <div>{children}</div>
    </div>
  );
}
