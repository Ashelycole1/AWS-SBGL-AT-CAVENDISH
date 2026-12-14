import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Glyph, GlyphCluster, type GlyphName, type Tone } from "./Glyph";
import { Container } from "./SectionHeading";

/** Hero for inner pages: back link, glyph + mono kicker, H1, lead, actions, tile cluster. */
export function PageHero({
  kicker,
  title,
  lead,
  glyph = "dot",
  tone = "orange",
  seed = 0,
  children,
}: {
  kicker: string;
  title: string;
  lead: ReactNode;
  glyph?: GlyphName;
  tone?: Tone;
  seed?: number;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line">
      <Container className="py-12 md:py-20">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" size={15} /> Back to home
        </Link>
        <div className="mt-6 flex items-end justify-between gap-10">
          <div className="max-w-3xl animate-rise">
            <div className="flex items-center gap-3">
              <Glyph name={glyph} tone={tone} size={34} />
              <p className="font-mono text-sm text-muted">{kicker}</p>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">{title}</h1>
            <div className="mt-5 max-w-2xl text-lg text-muted">{lead}</div>
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          <div className="hidden md:block">
            <GlyphCluster seed={seed} />
          </div>
        </div>
      </Container>
    </section>
  );
}
