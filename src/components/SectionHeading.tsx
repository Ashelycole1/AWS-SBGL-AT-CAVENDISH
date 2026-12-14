import type { ReactNode } from "react";
import { Glyph, GlyphCluster, type GlyphName, type Tone } from "./Glyph";
import { PixelMark } from "./PixelMark";

/** Glyph tile above an H2, a lead, and a glyph cluster or action at the right. */
export function SectionHeading({
  id,
  title,
  lead,
  glyph = "dot",
  tone = "green",
  pixel = false,
  action,
  cluster = true,
  seed = 0,
  small = false,
}: {
  id?: string;
  title: string;
  lead?: ReactNode;
  glyph?: GlyphName;
  tone?: Tone;
  /** Use the pixel mark instead of a glyph tile. */
  pixel?: boolean;
  action?: ReactNode;
  cluster?: boolean;
  seed?: number;
  /** Smaller H2 (used in two-column rows). */
  small?: boolean;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {pixel ? <PixelMark size={32} className="mb-5" /> : <Glyph name={glyph} tone={tone} size={32} className="mb-5" />}
        <h2
          id={id}
          className={`font-semibold leading-[1.05] ${small ? "text-3xl" : "text-3xl md:text-5xl"}`}
        >
          {title}
        </h2>
        {lead ? <p className="mt-4 text-base text-muted md:text-lg">{lead}</p> : null}
      </div>
      {action || cluster ? (
        <div className="flex shrink-0 flex-col items-start gap-4 md:items-end">
          {cluster && !small ? (
            <div className="hidden md:block">
              <GlyphCluster seed={seed} cols={2} size={36} />
            </div>
          ) : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}

/** Mono kicker label in an accent colour. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-xs ${className || "text-green-ink"}`}>{children}</p>;
}

/** Centred content column used by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 sm:px-10 ${className}`}>{children}</div>;
}

/** Dark bordered panel. */
export function Panel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border border-line bg-panel ${className}`}>{children}</div>;
}
