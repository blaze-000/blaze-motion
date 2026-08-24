import type { Metadata } from "next";
import { ConfigStudio } from "@/components/tools/config-studio";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "config.ts Generator & Studio — blaze-motion",
  description:
    "Visual physics tuner for blaze-motion. Customize animation durations, travel distances, cubic-bezier easing curves, and generate your repo config.",
  path: "/config-generator",
});

export default function ConfigGeneratorPage() {
  return (
    <div className="container gutter-x section-y-tight">
      <ConfigStudio />
    </div>
  );
}
