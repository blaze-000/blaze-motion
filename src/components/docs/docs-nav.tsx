"use client";

import { RiMenuLine } from "@remixicon/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavGroup } from "@/lib/registry";

function useActiveAnchor(trackedIds: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const sections = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      setActiveId(null);
      return;
    }

    setActiveId(sections[0]?.id ?? null);

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const next = trackedIds.find((id) => visible.has(id));
        if (next) setActiveId(next);
      },
      // The -96px top edge is scroll-mt-24 on each section, so the line an anchor
      // jump lands on is the line that decides which entry is active.
      { rootMargin: "-96px 0px -70% 0px" },
    );
    for (const section of sections) observer.observe(section);

    return () => observer.disconnect();
  }, [trackedIds]);

  return activeId;
}

export function DocsNav({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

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

  const activeId = useActiveAnchor(trackedIds);

  const menu = (
    <div className="no-scrollbar flex min-h-0 flex-1 flex-col gap-2 overflow-auto">
      {groups.map((group) => (
        <div
          key={group.title}
          className="relative flex w-full min-w-0 flex-col p-0"
        >
          <div className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-ink-soft tracking-wider uppercase ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0">
            {group.title}
          </div>
          <div className="w-full text-sm">
            <ul className="flex w-full min-w-0 flex-col gap-0">
              {group.items.map((item) => {
                const [route, hash] = item.href.split("#");
                const routeMatch = pathname === route;
                const active = hash
                  ? routeMatch && hash === activeId
                  : routeMatch;
                return (
                  <li key={item.href} className="group/menu-item relative">
                    <Link
                      href={item.href}
                      aria-current={
                        active ? (hash ? "true" : "page") : undefined
                      }
                      data-active={active ? "" : undefined}
                      onClick={() => setOpen(false)}
                      className="group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-sm p-2 text-left text-sm text-ink-soft ring-sidebar-ring outline-hidden transition-[width,height,padding,background-color,color] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-blaze-tint data-active:font-semibold data-active:text-ink [&>span:last-child]:truncate h-11 lg:h-8"
                    >
                      <span>{item.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              size="lg"
              className="w-full justify-between lg:hidden"
            />
          }
        >
          Documentation
          <RiMenuLine />
        </SheetTrigger>
        <SheetContent side="left" className="gap-0">
          <SheetHeader className="border-b border-line">
            <SheetTitle>Documentation</SheetTitle>
          </SheetHeader>
          <nav
            aria-label="Documentation"
            className="flex min-h-0 flex-1 flex-col p-4"
          >
            {menu}
          </nav>
        </SheetContent>
      </Sheet>

      <nav
        aria-label="Documentation"
        className="hidden lg:sticky lg:top-20 lg:block lg:h-fit lg:w-56 lg:shrink-0"
      >
        <div className="flex h-full w-full flex-col bg-transparent text-sidebar-foreground">
          {menu}
        </div>
      </nav>
    </>
  );
}
