import { Glyph, glyphNames, toneNames } from "./Glyph";
import { PixelMark } from "./PixelMark";

/**
 * Full-width divider between sections: a label chip followed by a row of
 * glyph tiles that drifts slowly sideways. It pauses on hover and stays still
 * for visitors who prefer reduced motion.
 */
export function TileStrip({ label, seed = 0 }: { label: string; seed?: number }) {
  const tiles = Array.from({ length: 24 }, (_, i) => ({
    name: glyphNames[(i * 7 + seed) % glyphNames.length],
    tone: toneNames[(i + seed) % toneNames.length],
  }));

  return (
    <div className="marquee-host relative flex h-14 overflow-hidden border-y border-line bg-panel">
      <div className="relative z-10 flex shrink-0 items-center gap-0 bg-panel">
        <span className="grid h-14 w-14 place-items-center bg-header">
          <PixelMark size={28} />
        </span>
        <p className="flex h-14 items-center whitespace-nowrap border-r border-line bg-panel px-5 font-mono text-xs tracking-wide text-ink sm:text-sm">
          {label}
        </p>
      </div>
      <div className="flex w-max animate-marquee" aria-hidden="true">
        {[...tiles, ...tiles].map((t, i) => (
          <Glyph key={i} name={t.name} tone={t.tone} size={56} />
        ))}
      </div>
    </div>
  );
}
