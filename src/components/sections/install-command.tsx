import { CopyButton } from "@/components/docs/copy-button";
import { installCommand } from "@/lib/install-command";
import { cn } from "@/lib/utils";

export function InstallCommand({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-xl bg-paper-2 py-2 pr-2 pl-4",
        className,
      )}
    >
      {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable command text, WCAG 2.1.1 */}
      <code
        // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
        tabIndex={0}
        role="region"
        aria-label="Install command"
        className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-ink"
      >
        {installCommand}
      </code>
      <CopyButton
        value={installCommand}
        label="Copy install command"
        className="size-11 shrink-0 md:size-8"
      />
    </div>
  );
}
