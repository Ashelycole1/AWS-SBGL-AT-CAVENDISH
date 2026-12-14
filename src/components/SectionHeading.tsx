import type { ReactNode } from "react";
import { Glyph, type GlyphName, type Tone } from "./Glyph";

/** Glyph tile above an H2, with an optional lead and an action on the right. */
export function SectionHeading({
  id,
  title,
  lead,
  glyph = "dot",
  tone = "orange",
  action,
}: {
  id?: string;
  title: string;
  lead?: ReactNode;
  glyph?: GlyphName;
  tone?: Tone;
  action?: ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Glyph name={glyph} tone={tone} size={32} className="mb-5" />
        <h2 id={id} className="text-3xl font-semibold leading-tight md:text-5xl">
          {title}
        </h2>
        {lead ? <p className="mt-4 text-base text-muted md:text-lg">{lead}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Mono kicker label, e.g. "Upcoming · Workshop". */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs uppercase tracking-[0.14em] text-accent-ink ${className}`}>
      {children}
    </p>
  );
}

/** Centred content column used by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
