"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { NavGroup, NavItem } from "@/lib/registry";
import { cn } from "@/lib/utils";

// Mirrors scroll-mt-24 (6rem = 96px) on each section, so the line an anchor
// jump lands on is the same line that decides which entry is active.
const SCROLL_LINE_OFFSET = 96;

export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();

  const trackedIds = useMemo(
    () =>
      groups.flatMap((group) =>
        group.items.flatMap((item) => {
          const [route, hash] = item.href.split("#");
          return hash && route === pathname ? [hash] : [];
        }),
      ),
    [groups, pathname],
  );

  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (trackedIds.length === 0) {
      setActiveId(null);
      return;
    }

    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      setActiveId(null);
      return;
    }

    const computeActive = () => {
      let winner = sections[0]?.id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= SCROLL_LINE_OFFSET) {
          winner = section.id;
        }
      }
      if (winner) setActiveId(winner);
    };

    const steps = 101;
    const threshold = Array.from({ length: steps }, (_, i) => i / (steps - 1));
    const observer = new IntersectionObserver(computeActive, { threshold });
    for (const section of sections) observer.observe(section);
    computeActive();

    return () => observer.disconnect();
  }, [trackedIds]);

  const renderLink = (item: NavItem) => {
    // A "#section" entry is an anchor inside a page, never a page — usePathname has no
    // hash, and aria-current="page" would be a lie on the route it already points at.
    const [route, hash] = item.href.split("#");
    const routeMatch = pathname === route;
    const active = hash ? routeMatch && hash === activeId : routeMatch;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? (hash ? "true" : "page") : undefined}
        className={cn(
          "rounded-lg px-3 py-1.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground",
          active && "bg-secondary text-foreground",
        )}
      >
        {item.title}
      </Link>
    );
  };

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
          {group.items.map(renderLink)}
        </div>
      ))}
    </nav>
  );
}
