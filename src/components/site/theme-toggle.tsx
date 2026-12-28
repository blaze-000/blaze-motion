"use client";

import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { useTheme } from "@/components/site/theme-provider";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11 md:size-9"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* The icon and the accessible name come from the data-theme attribute via `dark:`, never
          from resolvedTheme — it reads "light" until mount, so it would mismatch on hydration. */}
      <RiMoonLine aria-hidden="true" className="dark:hidden" />
      <RiSunLine aria-hidden="true" className="hidden dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </Button>
  );
}
