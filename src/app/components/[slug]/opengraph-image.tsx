import { renderOgCard } from "@/lib/og";
import { firstSentence, getPreset, presets } from "@/lib/registry";
import { OG_IMAGE } from "@/lib/seo";

export const alt = "blaze-motion preset";
export const size = { width: OG_IMAGE.width, height: OG_IMAGE.height };
export const contentType = "image/png";

export function generateStaticParams() {
  return presets.map((preset) => ({ slug: preset.slug }));
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preset = getPreset(slug);

  if (!preset) {
    return renderOgCard({
      eyebrow: "blaze-motion / components",
      title: "Motion presets",
      subtitle: "Presets you spread onto your own elements.",
    });
  }

  return renderOgCard({
    eyebrow: `blaze-motion / ${preset.slug}`,
    title: preset.title,
    subtitle: firstSentence(preset.summary),
  });
}
