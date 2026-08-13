"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavGroup } from "@/lib/registry";
import { cn } from "@/lib/utils";

export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Documentation"
      className="flex flex-row gap-4 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
    >
      {groups.map((group) => (
        <div
          key={group.title}
          className="flex shrink-0 flex-row items-center gap-1 lg:flex-col lg:items-stretch"
        >
          <p className="px-3 text-xs font-medium tracking-wider whitespace-nowrap text-muted-foreground uppercase lg:pb-1">
            {group.title}
          </p>
          {group.items.map((item) => {
            // A "#section" entry is an anchor inside a page, never a page — usePathname has no
            // hash, and aria-current="page" would be a lie on the route it already points at.
            const [route, hash] = item.href.split("#");
            const active = !hash && pathname === route;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
                  active && "bg-secondary text-foreground",
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
