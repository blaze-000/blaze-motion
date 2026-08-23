import Image from "next/image";
import { BandKeyframeField } from "@/components/sections/keyframe-field";

export function ImageStrip({ src }: { src?: string }) {
  return (
    <div aria-hidden className="relative aspect-16/5 w-full overflow-hidden">
      {src ? (
        <Image src={src} alt="" fill sizes="100vw" className="object-cover" />
      ) : (
        <BandKeyframeField />
      )}
    </div>
  );
}
