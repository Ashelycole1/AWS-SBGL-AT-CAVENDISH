/**
 * Square glyph tiles: a flat colour square with a black geometric shape.
 * Drawn for this site in the reference's five-colour palette.
 */
const shapes = {
  bowtie: (
    <>
      <path d="M4 5h3a7 7 0 0 1 0 14H4Z" />
      <path d="M20 5h-3a7 7 0 0 0 0 14h3Z" />
    </>
  ),
  four: (
    <>
      <circle cx="8" cy="8" r="2.6" />
      <circle cx="16" cy="8" r="2.6" />
      <circle cx="8" cy="16" r="2.6" />
      <circle cx="16" cy="16" r="2.6" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
  dumbbell: (
    <path d="M4 9a3 3 0 0 1 6 0h4a3 3 0 1 1 0 6h-4a3 3 0 1 1-6 0 3 3 0 0 1 0-6Z" />
  ),
  link: <path d="M5.5 3.5a3 3 0 0 1 4.2 4.2l6.6 6.6a3 3 0 1 1-2 2L7.7 9.7a3 3 0 0 1-2.2-6.2Z" />,
  dot: <circle cx="12" cy="12" r="6" />,
  three: (
    <>
      <circle cx="12" cy="7" r="3.2" />
      <circle cx="7" cy="16" r="3.2" />
      <circle cx="17" cy="16" r="3.2" />
    </>
  ),
  ring: <path fillRule="evenodd" d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm6 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />,
  arc: <path d="M5 20A15 15 0 0 1 20 5v5a10 10 0 0 0-10 10Z" />,
  sparkle: (
    <path d="M12 3c.6 4.8 1.6 7.4 9 9-7.4 1.6-8.4 4.2-9 9-.6-4.8-1.6-7.4-9-9 7.4-1.6 8.4-4.2 9-9Z" />
  ),
  half: <path d="M14 4a8 8 0 0 0 0 16Z" />,
  burst: (
    <path d="M12 2l1.8 5.2L19 5l-2.2 5.2L22 12l-5.2 1.8L19 19l-5.2-2.2L12 22l-1.8-5.2L5 19l2.2-5.2L2 12l5.2-1.8L5 5l5.2 2.2Z" />
  ),
} as const;

export type GlyphName = keyof typeof shapes;
export const glyphNames = Object.keys(shapes) as GlyphName[];

const tones = {
  orange: "bg-orange",
  blue: "bg-blue",
  green: "bg-green",
  purple: "bg-purple",
  pink: "bg-pink",
} as const;

export type Tone = keyof typeof tones;
export const toneNames = Object.keys(tones) as Tone[];

/** Text colour that matches each tone (for kickers and "Squad 01" style labels). */
export const toneText: Record<Tone, string> = {
  orange: "text-orange",
  blue: "text-blue-ink",
  green: "text-green-ink",
  purple: "text-purple",
  pink: "text-pink",
};

/** Top-border colour for cards. */
export const toneBorder: Record<Tone, string> = {
  orange: "border-t-orange",
  blue: "border-t-blue",
  green: "border-t-green",
  purple: "border-t-purple",
  pink: "border-t-pink",
};

export function Glyph({
  name,
  tone = "green",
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
      className={`inline-grid shrink-0 place-items-center text-black ${tones[tone]} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.66} height={size * 0.66} fill="currentColor">
        {shapes[name]}
      </svg>
    </span>
  );
}

/** Deterministic pick so server and client always agree. */
export function pick(i: number, seed = 0) {
  return {
    name: glyphNames[(i * 5 + seed * 3) % glyphNames.length],
    tone: toneNames[(i + seed) % toneNames.length],
  };
}

/** Small checkerboard cluster used at the right of headings (2 rows × 3, with gaps). */
export function GlyphCluster({ seed = 0, size = 36, cols = 3 }: { seed?: number; size?: number; cols?: number }) {
  const cells = Array.from({ length: cols * 2 }, (_, i) => i);
  return (
    <div
      aria-hidden="true"
      className="grid border border-line"
      style={{ gridTemplateColumns: `repeat(${cols}, ${size}px)` }}
    >
      {cells.map((i) =>
        (i + seed) % 4 === 0 ? (
          <span key={i} style={{ width: size, height: size }} />
        ) : (
          <Glyph key={i} size={size} {...pick(i, seed)} />
        ),
      )}
    </div>
  );
}
