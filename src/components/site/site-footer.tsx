import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-primary flex-col gap-4 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:py-10">
        <p>A preset-driven motion engine for React.</p>
        <div className="flex items-center gap-6">
          <Link
            href="/components"
            className="transition-colors hover:text-foreground"
          >
            Components
          </Link>
          <span>© {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
