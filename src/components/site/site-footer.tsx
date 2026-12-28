import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container gutter-x section-y-tight flex flex-col gap-4 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="inline-flex min-h-11 w-fit items-center font-display text-base font-bold text-ink md:min-h-9"
          >
            blaze-<span className="text-blaze-text">motion</span>
          </Link>
          <p>A preset-driven motion engine for React.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link
            href="/components"
            className="inline-flex min-h-11 items-center transition-colors hover:text-ink md:min-h-9"
          >
            Components
          </Link>
          <Link
            href="/config-generator"
            className="inline-flex min-h-11 items-center transition-colors hover:text-ink md:min-h-9"
          >
            Config Studio
          </Link>
          <span>© {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
