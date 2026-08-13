import { DocsNav } from "@/components/docs/docs-nav";
import { docsNav } from "@/lib/registry";

export default function ComponentsLayout({
  children,
}: LayoutProps<"/components">) {
  return (
    <div className="mx-auto w-full max-w-primary px-4">
      <div className="flex flex-col gap-8 py-8 lg:flex-row lg:gap-12 lg:py-12">
        <aside className="lg:sticky lg:top-20 lg:h-fit lg:w-56 lg:shrink-0">
          <DocsNav groups={docsNav} />
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
