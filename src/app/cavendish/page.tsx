import type { Metadata } from "next";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, Panel } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "About Cavendish University Uganda",
  description: `Our home campus: ${site.university}, ${site.address}.`,
};

export default function CavendishPage() {
  const venues = [...new Set(events.map((e) => e.venue))];
  const facts = [
    { k: "City", v: "Kampala", s: "Uganda", c: "text-green-ink" },
    { k: "Address", v: "Plot 1469", s: "Ggaba Road", c: "text-orange" },
    { k: "Chapter Launch", v: "25 Nov 2026", s: "Introduction to AWS", c: "text-blue-ink" },
    { k: "Core Team", v: String(team.length), s: "Student builders", c: "text-purple" },
  ];

  return (
    <>
      <PageHero
        kicker="Host University"
        title={site.university}
        glyph="sparkle"
        tone="green"
        seed={4}
        lead={<p>Our home campus on Ggaba Road in Kampala, where the AWS Student Builder Group meets, learns and builds.</p>}
      >
        <RouteButton href="/community" variant="solid">
          Explore AWS SBG Cavendish
        </RouteButton>
        <RouteButton href="/events">Events on Campus</RouteButton>
      </PageHero>

      <TileStrip label="Cavendish University Uganda • Kampala" seed={8} />

      <section className="py-16 md:py-20">
        <Container>
          <dl className="grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col bg-panel p-5">
                <dt className="order-1 font-mono text-[11px] text-muted">{f.k}</dt>
                <dd className={`order-2 mt-2 font-mono text-2xl font-bold ${f.c}`}>{f.v}</dd>
                <dd className="order-3 mt-1 text-xs text-muted">{f.s}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Panel className="p-7 md:p-9">
              <p className="flex items-center gap-2 text-xs text-green-ink">
                <MapPin aria-hidden="true" size={13} /> Campus &amp; Location
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Our Campus in Kampala</h2>
              <address className="mt-4 text-sm not-italic leading-relaxed text-soft">
                {site.university}
                <br />
                Plot 1469 Ggaba Road
                <br />
                Kampala, Uganda
              </address>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                The chapter&apos;s workshops, study sessions and watch parties take place on campus.
              </p>
            </Panel>
            <Panel className="p-7 md:p-9">
              <p className="flex items-center gap-2 text-xs text-blue-ink">
                <CalendarDays aria-hidden="true" size={13} /> Chapter Venues
              </p>
              <h2 className="mt-3 text-2xl font-semibold">Where We Have Met</h2>
              <ul className="mt-5 space-y-3">
                {venues.map((v) => (
                  <li key={v} className="flex items-center gap-2.5 border border-line bg-bg p-3 text-[13px] text-soft">
                    <MapPin aria-hidden="true" size={14} className="shrink-0 text-purple" />
                    {v}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <Panel className="mt-6 p-7">
            <Users aria-hidden="true" size={17} className="text-pink" />
            <h2 className="mt-4 text-[15px] font-semibold">Community Relationship</h2>
            <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-muted">
              AWS SBG Cavendish is a student-led technical community based at {site.university}, run
              by students for students.
            </p>
          </Panel>
        </Container>
      </section>

      <TileStrip label="Cavendish • Kampala • Student Innovation" seed={9} />
    </>
  );
}
