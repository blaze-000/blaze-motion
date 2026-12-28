import { RiGithubFill } from "@remixicon/react";
import Link from "next/link";
import { SiteNavLinks } from "@/components/site/site-nav-links";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { SOURCE_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="container gutter-x flex h-14 items-center justify-between md:h-16">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-base font-bold tracking-tight whitespace-nowrap text-ink md:min-h-9 md:text-lg"
        >
          blaze-<span className="text-blaze-text">motion</span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1.5">
          <SiteNavLinks />
          {SOURCE_URL && (
            <Link
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-11 md:size-9",
              )}
            >
              <RiGithubFill aria-hidden="true" />
              <span className="sr-only">View source on GitHub</span>
            </Link>
          )}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
