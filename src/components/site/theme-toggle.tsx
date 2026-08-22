"use client";

import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Icon + accessible name are driven by the data-theme attribute, never by
  // `resolvedTheme` — that value is undefined on the server, so rendering from
  // it would mismatch on hydration.
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11 md:size-8"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <RiMoonLine aria-hidden="true" className="dark:hidden" />
      <RiSunLine aria-hidden="true" className="hidden dark:block" />
      <span className="sr-only dark:hidden">Switch to dark theme</span>
      <span className="sr-only hidden dark:inline">Switch to light theme</span>
    </Button>
  );
}
