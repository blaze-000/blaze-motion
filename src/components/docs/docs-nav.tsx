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

    const hashId = window.location.hash.slice(1);
    const initialId =
      hashId && trackedIds.includes(hashId)
        ? hashId
        : (sections[0]?.id ?? null);
    setActiveId(initialId);

    const visible = new Set<string>();

    const isAtScrollBottom = () =>
      window.scrollY > 0 &&
      window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

    const resolveActive = () => {
      if (isAtScrollBottom()) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          setActiveId(lastSection.id);
          return;
        }
      }
      const next = trackedIds.find((id) => visible.has(id));
      if (next) setActiveId(next);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        resolveActive();
      },
      // The -96px top edge is scroll-mt-24 on each section, so the line an anchor
      // jump lands on is the line that decides which entry is active.
      { rootMargin: "-96px 0px -70% 0px" },
    );
    for (const section of sections) observer.observe(section);

    const onHashChange = () => {
      const nextHash = window.location.hash.slice(1);
      if (nextHash && trackedIds.includes(nextHash)) {
        setActiveId(nextHash);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("scroll", resolveActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("scroll", resolveActive);
    };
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

  const activeTitle = useMemo(() => {
    for (const group of groups) {
      for (const item of group.items) {
        const [route, hash] = item.href.split("#");
        const routeMatch = pathname === route;
        const active = hash ? routeMatch && hash === activeId : routeMatch;
        if (active) return item.title;
      }
    }
    return "Documentation";
  }, [groups, pathname, activeId]);

  const menu = (
    <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto">
      {groups.map((group) => (
        <div
          key={group.title}
          className="relative flex w-full min-w-0 flex-col p-0"
        >
          <div className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium tracking-wider text-ink-soft uppercase transition-[margin,opacity] duration-200 ease-linear [&>svg]:size-4 [&>svg]:shrink-0">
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
                      className="group/menu-button flex h-11 w-full items-center gap-2 overflow-hidden rounded-sm p-2 text-left text-sm text-ink-soft ring-sidebar-ring outline-hidden transition-[width,height,padding,background-color,color] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50 data-active:bg-blaze-tint data-active:font-semibold data-active:text-ink lg:h-8 [&>span:last-child]:truncate"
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
        <div className="sticky top-14 z-30 -mx-4 bg-paper/90 px-4 py-2 backdrop-blur-md md:top-16 md:-mx-6 md:px-6 lg:hidden">
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="lg"
                className="w-full justify-between bg-card/95 dark:bg-card/95"
              />
            }
          >
            <span className="truncate">{activeTitle}</span>
            <RiMenuLine />
          </SheetTrigger>
        </div>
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
        className="hidden lg:sticky-rail lg:block lg:w-56 lg:shrink-0"
      >
        <div className="flex h-full w-full flex-col bg-transparent text-sidebar-foreground">
          {menu}
        </div>
      </nav>
    </>
  );
}
