import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Glyph, toneBorder, toneText, type GlyphName, type Tone } from "./Glyph";

const dot: Record<Tone, string> = {
  orange: "bg-orange",
  blue: "bg-blue",
  green: "bg-green",
  purple: "bg-purple",
  pink: "bg-pink",
};

/** Ecosystem card: coloured top edge, glyph + mono kicker, H3, text, coloured bullets, button. */
export function TopicCard({
  kicker,
  title,
  children,
  glyph,
  tone = "green",
  points,
  action,
}: {
  kicker: string;
  title: string;
  children: ReactNode;
  glyph: GlyphName;
  tone?: Tone;
  points?: string[];
  action?: ReactNode;
}) {
  return (
    <article className={`flex flex-col border-t-2 bg-panel p-6 sm:p-8 ${toneBorder[tone]}`}>
      <div className="flex items-center gap-3">
        <Glyph name={glyph} tone={tone} size={28} />
        <p className="font-mono text-xs text-muted">{kicker}</p>
      </div>
      <h3 className="mt-5 text-2xl font-semibold leading-snug">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-soft">{children}</div>
      {points?.length ? (
        <ul className="mt-5 space-y-2 text-[13px] text-muted">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span aria-hidden="true" className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${dot[tone]}`} />
              {p}
            </li>
          ))}
        </ul>
      ) : null}
      {action ? <div className="mt-auto pt-7">{action}</div> : null}
    </article>
  );
}

/** Feature cell with a coloured top border (activities, service domains). */
export function FeatureCell({
  icon,
  title,
  children,
  tone = "green",
  sub,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  tone?: Tone;
  /** Mono line under the title (e.g. service names). */
  sub?: string;
}) {
  return (
    <div className={`h-full border-t-2 bg-panel p-6 ${toneBorder[tone]}`}>
      <span className={toneText[tone]}>{icon}</span>
      <h3 className="mt-4 text-base font-semibold">{title}</h3>
      {sub ? <p className="mt-2 font-mono text-[11px] leading-relaxed text-green-ink">{sub}</p> : null}
      <p className="mt-2 text-[13px] leading-relaxed text-muted">{children}</p>
    </div>
  );
}

/** Bordered cell: icon + bold title + mono sub-line, with an arrow when it links. */
export function Tile({ icon, title, sub, href }: { icon: ReactNode; title: string; sub: string; href?: string }) {
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span className="text-green-ink">{icon}</span>
        {href ? (
          <ArrowRight aria-hidden="true" size={14} className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-green-ink motion-reduce:transform-none" />
        ) : null}
      </div>
      <p className="mt-3 text-sm font-semibold">{title}</p>
      <p className="mt-1 font-mono text-[11px] text-muted">{sub}</p>
    </>
  );
  const cls = "group block h-full bg-panel p-5 transition-colors";
  return href ? (
    <Link href={href} className={`${cls} hover:bg-panel-2`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/** Navigate-every-section tile: glyph tile, title, blurb, arrow. */
export function NavTile({
  href,
  title,
  blurb,
  glyph,
  tone,
}: {
  href: string;
  title: string;
  blurb: string;
  glyph: GlyphName;
  tone: Tone;
}) {
  return (
    <Link href={href} className="group block h-full bg-panel p-6 transition-colors hover:bg-panel-2">
      <div className="flex items-start justify-between">
        <Glyph name={glyph} tone={tone} size={32} />
        <ArrowUpRight aria-hidden="true" size={16} className="text-muted transition-colors group-hover:text-green-ink" />
      </div>
      <p className="mt-5 text-[15px] font-semibold">{title}</p>
      <p className="mt-1 text-xs text-muted">{blurb}</p>
    </Link>
  );
}

/** Grid with hairline gaps (the reference's bordered-cell look). */
export function TileGrid({
  children,
  cols = "sm:grid-cols-2 lg:grid-cols-4",
  className = "",
}: {
  children: ReactNode;
  cols?: string;
  className?: string;
}) {
  return <div className={`grid gap-px border border-line bg-line ${cols} ${className}`}>{children}</div>;
}
