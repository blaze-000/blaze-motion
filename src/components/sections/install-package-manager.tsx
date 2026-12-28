"use client";

import { createContext, type ReactNode, useContext, useState } from "react";
import { CopyButton } from "@/components/docs/copy-button";
import {
  installCommandFor,
  PACKAGE_MANAGERS,
  type PackageManager,
} from "@/lib/install-command";
import { cn } from "@/lib/utils";

const DEFAULT_MANAGER: PackageManager = "pnpm";

const PackageManagerContext = createContext<{
  selected: PackageManager;
  select: (manager: PackageManager) => void;
}>({ selected: DEFAULT_MANAGER, select: () => {} });

export function PackageManagerProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState<PackageManager>(DEFAULT_MANAGER);

  return (
    <PackageManagerContext value={{ selected, select }}>
      {children}
    </PackageManagerContext>
  );
}

export function PackageManagerPicker() {
  const { selected, select } = useContext(PackageManagerContext);

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <span className="font-mono text-xs font-semibold text-ink-soft">
        Package Manager:
      </span>
      {PACKAGE_MANAGERS.map((manager) => (
        <button
          type="button"
          key={manager}
          aria-pressed={selected === manager}
          onClick={() => select(manager)}
          className={cn(
            "min-h-10 rounded-lg border px-3 py-1 font-mono text-xs font-semibold transition-all sm:min-h-9",
            selected === manager
              ? "border-blaze-2 bg-card text-ink shadow-sm ring-1 ring-blaze-2/40"
              : "border-line bg-paper-2/50 text-ink-soft hover:bg-card hover:text-ink",
          )}
        >
          {manager}
        </button>
      ))}
    </div>
  );
}

export function PackageManagerCommand() {
  const { selected } = useContext(PackageManagerContext);
  const command = installCommandFor(selected);

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-paper-2 p-4 font-mono text-xs text-ink shadow-soft sm:text-sm">
      {/* biome-ignore lint/a11y/useSemanticElements: role=region names the scrollable command text, WCAG 2.1.1 */}
      <span
        // biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard-reachable scroll region, WCAG 2.1.1
        tabIndex={0}
        role="region"
        aria-label={`${selected} install command`}
        className="no-scrollbar min-w-0 flex-1 overflow-x-auto pr-3 whitespace-nowrap"
      >
        {command}
      </span>
      <CopyButton
        value={command}
        label={`Copy the ${selected} install command`}
        className="shrink-0 rounded-lg border-line bg-card hover:bg-paper hover:text-ink"
      />
    </div>
  );
}
