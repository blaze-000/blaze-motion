import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container gutter-x section-y-tight flex flex-col gap-4 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <Link
            href="/"
            className="inline-flex w-fit min-h-11 items-center font-display text-base font-bold text-ink md:min-h-0"
          >
            blaze-<span className="text-blaze">motion</span>
          </Link>
          <p>A preset-driven motion engine for React.</p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="/components"
            className="inline-flex min-h-11 items-center transition-colors hover:text-ink md:min-h-0"
          >
            Components
          </Link>
          <span>© {SITE_NAME}</span>
        </div>
      </div>
    </footer>
  );
}
