"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/components", label: "Components" },
  { href: "/config-generator", label: "Config Studio" },
] as const;

export function SiteNavLinks() {
  const pathname = usePathname();

  return (
    <>
      {NAV_ITEMS.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 items-center rounded-sm px-3 text-sm font-semibold whitespace-nowrap transition-colors md:min-h-9",
              isActive
                ? "bg-paper-2 text-ink"
                : "text-ink-soft hover:bg-paper-2 hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
