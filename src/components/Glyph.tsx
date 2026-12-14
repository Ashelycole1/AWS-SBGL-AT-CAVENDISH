/**
 * Square glyph tiles: flat colour squares with a simple black shape.
 * Our own geometric set (not the reference's icons), in the brand palette.
 */
const shapes = {
  dot: <circle cx="12" cy="12" r="5" />,
  ring: <path fillRule="evenodd" d="M12 5a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />,
  half: <path d="M12 4a8 8 0 0 0 0 16Z" />,
  quarter: <path d="M5 19A14 14 0 0 1 19 5v5a9 9 0 0 0-9 9Z" />,
  three: (
    <>
      <circle cx="12" cy="7" r="3" />
      <circle cx="7" cy="16" r="3" />
      <circle cx="17" cy="16" r="3" />
    </>
  ),
  bars: (
    <>
      <rect x="5" y="6" width="14" height="4" />
      <rect x="5" y="14" width="14" height="4" />
    </>
  ),
  diamond: <path d="M12 3 21 12 12 21 3 12Z" />,
  plus: <path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6Z" />,
  wave: <path d="M3 14c3-6 6-6 9 0s6 6 9 0v5H3Z" />,
  cloud: <path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.5 4.3 4.3 0 0 1 17.5 18Z" />,
} as const;

export type GlyphName = keyof typeof shapes;
export const glyphNames = Object.keys(shapes) as GlyphName[];

const tones = {
  orange: "bg-t1 text-[#17122e]",
  indigo: "bg-t2 text-[#ff9900]",
  violet: "bg-t3 text-[#17122e]",
  sand: "bg-t4 text-[#17122e]",
  lilac: "bg-t5 text-[#21164a]",
} as const;

export type Tone = keyof typeof tones;
export const toneNames = Object.keys(tones) as Tone[];

export function Glyph({
  name,
  tone = "orange",
  size = 40,
  className = "",
}: {
  name: GlyphName;
  tone?: Tone;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center ${tones[tone]} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.62} height={size * 0.62} fill="currentColor">
        {shapes[name]}
      </svg>
    </span>
  );
}

/** A small cluster of tiles, used in page heroes (checkerboard with gaps). */
export function GlyphCluster({ seed = 0, size = 36 }: { seed?: number; size?: number }) {
  const cells = Array.from({ length: 6 }, (_, i) => i);
  return (
    <div aria-hidden="true" className="grid grid-cols-3 gap-0" style={{ width: size * 3 }}>
      {cells.map((i) =>
        (i + seed) % 3 === 1 ? (
          <span key={i} style={{ width: size, height: size }} />
        ) : (
          <Glyph
            key={i}
            size={size}
            name={glyphNames[(i * 3 + seed) % glyphNames.length]}
            tone={toneNames[(i + seed) % toneNames.length]}
          />
        ),
      )}
    </div>
  );
}
