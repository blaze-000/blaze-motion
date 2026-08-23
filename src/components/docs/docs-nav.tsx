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
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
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
    <SidebarContent className="gap-2">
      {groups.map((group) => (
        <SidebarGroup key={group.title} className="p-0">
          <SidebarGroupLabel className="px-2 text-xs font-medium tracking-wider text-ink-soft uppercase">
            {group.title}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {group.items.map((item) => {
                const [route, hash] = item.href.split("#");
                const routeMatch = pathname === route;
                const active = hash
                  ? routeMatch && hash === activeId
                  : routeMatch;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      render={
                        <Link
                          href={item.href}
                          aria-current={
                            active ? (hash ? "true" : "page") : undefined
                          }
                          onClick={() => setOpen(false)}
                        />
                      }
                    >
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      ))}
    </SidebarContent>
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
        <Sidebar collapsible="none" className="w-full bg-transparent">
          {menu}
        </Sidebar>
      </nav>
    </>
  );
}
