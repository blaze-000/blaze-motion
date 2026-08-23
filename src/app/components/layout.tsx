import { DocsNav } from "@/components/docs/docs-nav";
import { SidebarProvider } from "@/components/ui/sidebar";
import { docsNav } from "@/lib/registry";

export default function ComponentsLayout({
  children,
}: LayoutProps<"/components">) {
  return (
    <div className="container gutter-x section-y-tight">
      <SidebarProvider className="min-h-0 flex-col gap-8 lg:flex-row lg:gap-12">
        <DocsNav groups={docsNav} />
        <div className="min-w-0 flex-1">{children}</div>
      </SidebarProvider>
    </div>
  );
}
