import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Glyph, GlyphCluster, type GlyphName, type Tone } from "./Glyph";
import { Container } from "./SectionHeading";

/** Inner-page hero: Back to Home, glyph + mono kicker, H1, lead, buttons, tile cluster. */
export function PageHero({
  kicker,
  title,
  lead,
  glyph = "dot",
  tone = "green",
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
    <section>
      <Container className="pb-16 pt-10 md:pb-16 md:pt-12">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[13px] text-soft transition-colors hover:text-ink">
          <ArrowLeft aria-hidden="true" size={14} /> Back to Home
        </Link>
        <div className="mt-6 flex items-end justify-between gap-10">
          <div className="max-w-3xl animate-rise">
            <div className="flex items-center gap-3">
              <Glyph name={glyph} tone={tone} size={30} />
              <p className="font-mono text-[13px] text-soft">{kicker}</p>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] md:text-5xl lg:text-6xl">{title}</h1>
            <div className="mt-5 max-w-2xl text-base text-muted md:text-lg">{lead}</div>
            {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
          </div>
          <div className="hidden md:block">
            <GlyphCluster seed={seed} cols={3} size={36} />
          </div>
        </div>
      </Container>
    </section>
  );
}
