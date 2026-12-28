import { SITE_URL } from "@/lib/seo";

export const PACKAGE_MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;

export type PackageManager = (typeof PACKAGE_MANAGERS)[number];

const runner: Record<PackageManager, string> = {
  npm: "npx",
  pnpm: "pnpm dlx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
};

const registryCommand = (item: string, manager: PackageManager = "npm") =>
  `${runner[manager]} shadcn@latest add ${SITE_URL}/r/${item}.json`;

export const REGISTRY_ITEM = "motion";

export const installCommand = registryCommand(REGISTRY_ITEM);

export function installCommandFor(
  manager: PackageManager,
  item: string = REGISTRY_ITEM,
): string {
  return registryCommand(item, manager);
}
