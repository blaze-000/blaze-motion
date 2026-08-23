import { CatalogRail } from "@/components/sections/catalog-rail";
import { PresetChip } from "@/components/sections/preset-chip";
import { Ul } from "@/lib/motion";
import { staggerParent } from "@/lib/motion/presets/stagger-parent";
import { type PresetEntry, presets } from "@/lib/registry";
import { cn } from "@/lib/utils";

const PREFIXED = [
  { title: "Slide", prefix: "slide-" },
  { title: "Zoom", prefix: "zoom-" },
  { title: "Fade", prefix: "fade-" },
];

// The trailing band takes whatever no prefix claimed, so a preset added under a new prefix
// still reaches the page instead of disappearing from it.
const bands: { title: string; items: PresetEntry[] }[] = [
  ...PREFIXED.map((band) => ({
    title: band.title,
    items: presets.filter((preset) => preset.slug.startsWith(band.prefix)),
  })),
  {
    title: "Everything else",
    items: presets.filter(
      (preset) => !PREFIXED.some((band) => preset.slug.startsWith(band.prefix)),
    ),
  },
];

export function CatalogSection() {
  return (
    <section className="container gutter-x section-y-loose">
      <h2 className="max-w-2xl text-h2 text-balance">
        Every preset, performing itself.
      </h2>
      <p className="mt-5 max-w-xl text-lead text-pretty text-ink-soft">
        Each tile runs its own preset. The badge names what that preset
        animates.
      </p>
      <CatalogRail>
        {bands.map((band) => (
          <div key={band.title}>
            <h3 className="text-h3">{band.title}</h3>
            <Ul
              {...staggerParent}
              className={cn(
                "mt-5 grid gap-4 sm:grid-cols-2",
                band.items.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-2",
              )}
            >
              {band.items.map((entry) => (
                <PresetChip key={entry.slug} entry={entry} />
              ))}
            </Ul>
          </div>
        ))}
      </CatalogRail>
    </section>
  );
}
