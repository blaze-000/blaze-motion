"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type DocTab = { value: string; label: string; content: ReactNode };

export function DocTabs({
  tabs,
  className,
}: {
  tabs: DocTab[];
  className?: string;
}) {
  return (
    <Tabs.Root
      defaultValue={tabs[0]?.value}
      className={cn("flex flex-col gap-3", className)}
    >
      <Tabs.List className="inline-flex w-fit items-center gap-1 rounded-lg border p-1">
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.value}
            value={tab.value}
            className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-selected:bg-secondary aria-selected:text-foreground"
          >
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.value} value={tab.value}>
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
