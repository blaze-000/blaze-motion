"use client";

import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
    <Tabs defaultValue={tabs[0]?.value} className={cn("gap-3", className)}>
      <TabsList className="md:group-data-horizontal/tabs:h-auto">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="md:min-h-9">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.value} value={tab.value}>
          {tab.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
