import { BandKeyframeField } from "@/components/sections/keyframe-field";

export function KeyframeBand() {
  return (
    <div aria-hidden className="relative aspect-16/5 w-full overflow-hidden">
      <BandKeyframeField />
    </div>
  );
}
