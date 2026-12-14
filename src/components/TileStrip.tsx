import { Glyph, pick } from "./Glyph";
import { AwsMark, PixelMark } from "./PixelMark";

/**
 * Full-width divider between sections: two glyph tiles, the aws mark, the pixel
 * mark, a white label, then glyph tiles to the edge (as on the reference).
 */
export function TileStrip({ label, seed = 0 }: { label: string; seed?: number }) {
  const tiles = Array.from({ length: 28 }, (_, i) => pick(i + 2, seed));
  return (
    <div className="flex h-14 overflow-hidden border-y border-line bg-black" role="presentation">
      <Glyph {...pick(0, seed)} size={56} />
      <Glyph {...pick(1, seed)} size={56} />
      <span className="grid h-14 w-14 shrink-0 place-items-center bg-black text-white" aria-hidden="true">
        <AwsMark />
      </span>
      <span className="grid h-14 w-14 shrink-0 place-items-center" aria-hidden="true">
        <PixelMark size={56} />
      </span>
      <p className="flex h-14 shrink-0 items-center whitespace-nowrap bg-white px-6 font-mono text-[13px] text-black sm:px-8">
        {label}
      </p>
      <div className="flex" aria-hidden="true">
        {tiles.map((t, i) => (
          <Glyph key={i} {...t} size={56} />
        ))}
      </div>
    </div>
  );
}
