import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Glyph, type GlyphName, type Tone } from "./Glyph";

const topBorder: Record<Tone, string> = {
  orange: "before:bg-t1",
  indigo: "before:bg-t2 dark:before:bg-t5",
  violet: "before:bg-t3",
  sand: "before:bg-t4",
  lilac: "before:bg-t5",
};

/** Panel with a coloured top edge, glyph and mono kicker. */
export function TopicCard({
  kicker,
  title,
  children,
  glyph,
  tone = "orange",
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
    <article
      className={`relative flex flex-col border border-line bg-panel p-6 before:absolute before:inset-x-0 before:top-0 before:h-1 sm:p-8 ${topBorder[tone]}`}
    >
      <div className="flex items-center gap-3">
        <Glyph name={glyph} tone={tone} size={30} />
        <p className="font-mono text-xs text-muted">{kicker}</p>
      </div>
      <h3 className="mt-5 text-2xl font-semibold leading-snug">{title}</h3>
      <div className="mt-3 text-muted">{children}</div>
      {points?.length ? (
        <ul className="mt-5 space-y-2 text-sm">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      ) : null}
      {action ? <div className="mt-auto pt-7">{action}</div> : null}
    </article>
  );
}

/** Bordered cell for icon + title + mono sub-line; becomes a link when href is given. */
export function Tile({
  icon,
  title,
  sub,
  href,
}: {
  icon: ReactNode;
  title: string;
  sub: string;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between">
        <span className="text-accent-ink">{icon}</span>
        {href ? (
          <ArrowUpRight
            aria-hidden="true"
            size={16}
            className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink motion-reduce:transform-none"
          />
        ) : null}
      </div>
      <p className="mt-4 font-semibold">{title}</p>
      <p className="mt-1 font-mono text-xs text-muted">{sub}</p>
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

/** Grid with hairline gaps (the reference's bordered-cell look). */
export function TileGrid({ children, cols = "sm:grid-cols-2 lg:grid-cols-4" }: { children: ReactNode; cols?: string }) {
  return <div className={`grid gap-px border border-line bg-line ${cols}`}>{children}</div>;
}
