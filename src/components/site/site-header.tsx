import { RiGithubFill } from "@remixicon/react";
import Link from "next/link";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { SOURCE_URL } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-primary items-center justify-between px-4 md:h-16">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight transition-colors hover:text-muted-foreground"
        >
          blaze-motion
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/components"
            className="rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Components
          </Link>
          {SOURCE_URL && (
            <Link
              href={SOURCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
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
