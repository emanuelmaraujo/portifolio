import type { CSSProperties } from "react";
import { SCENE_ROOT, type Asset } from "./assets";

/**
 * One layer of a diorama: a generated image (with alpha where it is an object) served as AVIF with a WebP fallback.
 * `z` is its depth: 0 sits on the far wall and does not move, 1 is the nearest plane and moves the most.
 */
export default function Pic({ asset, z = 0, className, sizes = "50vw", eager = false, style }: {
  asset: Asset; z?: number; className?: string; sizes?: string; eager?: boolean; style?: CSSProperties;
}) {
  const set = (ext: string) => asset.widths.map(w => `${SCENE_ROOT}/${asset.name}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture className={"ply" + (className ? " " + className : "")} style={{ "--z": z, ...style } as CSSProperties}>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img src={`${SCENE_ROOT}/${asset.name}-${asset.widths[asset.widths.length - 1]}.webp`} alt="" width={asset.width} height={asset.height}
        loading={eager ? "eager" : "lazy"} decoding="async" />
    </picture>
  );
}
