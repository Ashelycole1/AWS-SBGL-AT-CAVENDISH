import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { JoinBanner } from "@/components/JoinBanner";
import { RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { events } from "@/data/events";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Cavendish University Uganda",
  description: `Our home campus: ${site.university}, ${site.address}.`,
};

export default function CavendishPage() {
  const venues = [...new Set(events.map((e) => e.venue))];

  return (
    <>
      <PageHero
        kicker="Home campus"
        title={site.university}
        glyph="diamond"
        tone="sand"
        seed={4}
        lead={
          <p>
            Our group is based at {site.university} in Kampala. It is where we hold our
            workshops, study sessions and watch parties.
          </p>
        }
      >
        <RouteButton href="/events" variant="solid">
          Events on campus
        </RouteButton>
      </PageHero>

      <section aria-labelledby="find-title" className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading id="find-title" title="Find us" glyph="ring" tone="orange" />
            <address className="border border-line bg-panel p-7 not-italic">
              <MapPin aria-hidden="true" size={24} className="text-accent-ink" />
              <p className="mt-4 text-xl font-semibold">{site.university}</p>
              <p className="mt-1 text-muted">Plot 1469 Ggaba Road</p>
              <p className="text-muted">Kampala, Uganda</p>
            </address>
          </div>

          {/* A drawn "map card", not a real map: no external map link has been supplied. */}
          <div
            aria-hidden="true"
            className="relative min-h-72 overflow-hidden border border-line bg-header [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:32px_32px]"
          >
            <span className="absolute left-0 right-0 top-[58%] h-3 -rotate-6 bg-white/15" />
            <span className="absolute left-[38%] top-[56%] -translate-x-1/2 -translate-y-full">
              <span className="block bg-accent px-3 py-1.5 font-mono text-xs font-bold text-accent-contrast">
                SBG · Cavendish
              </span>
              <span className="mx-auto block h-4 w-0.5 bg-accent" />
            </span>
            <span className="absolute bottom-4 right-4 font-mono text-[11px] text-white/60">
              Ggaba Road · Kampala
            </span>
          </div>
        </Container>
      </section>

      <TileStrip label="Cavendish University Uganda • Kampala" seed={6} />

      <section aria-labelledby="venues-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="venues-title"
            title="Where we have met"
            lead="Venues used for our events so far."
            glyph="bars"
            tone="violet"
          />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {venues.map((v) => (
              <li key={v} className="flex items-center gap-3 bg-panel p-5">
                <MapPin aria-hidden="true" size={18} className="shrink-0 text-accent-ink" />
                {v}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
