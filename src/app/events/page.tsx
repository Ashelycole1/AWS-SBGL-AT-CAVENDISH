import type { Metadata } from "next";
import { EventCard } from "@/components/EventCard";
import { EventTicket } from "@/components/EventTicket";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, Panel } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { splitEvents } from "@/data/events";
import { getKampalaToday } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Events Archive",
  description: "Upcoming and past events of the AWS Student Builder Group at Cavendish University Uganda.",
};

export default async function EventsPage() {
  const today = await getKampalaToday();
  const { upcoming, past } = splitEvents(today);
  const [next, ...later] = upcoming;

  return (
    <>
      <PageHero
        kicker="Meetup Archive"
        title="Chapter Events"
        glyph="three"
        tone="orange"
        seed={6}
        lead={<p>Workshops, watch parties and our official launch, hosted by the AWS Student Builder Group at Cavendish University Uganda.</p>}
      >
        <ExternalButton link="meetup" variant="solid" label="Official AWS Meetup Page" />
        <RouteButton href="/activities">Explore Activities</RouteButton>
      </PageHero>

      <TileStrip label="Events • re:Invent Watch Party • AWS Meetup" seed={12} />

      <section aria-labelledby="upcoming-title" className="py-16 md:py-20">
        <Container>
          <Panel className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="font-mono text-xs text-green-ink">Upcoming Events</p>
              <h2 id="upcoming-title" className="mt-2 text-xl font-semibold md:text-2xl">
                Follow our AWS Meetup chapter for upcoming sessions
              </h2>
              <p className="mt-1 text-[13px] text-muted">New workshops, study sessions and watch parties are announced on Meetup and WhatsApp.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ExternalButton link="meetup" variant="solid" label="Check Meetup" />
              <ExternalButton link="whatsapp" label="Join WhatsApp Hub" />
            </div>
          </Panel>

          {next ? (
            <div className="mt-6">
              <EventTicket event={next} today={today} />
            </div>
          ) : null}
          {later.length ? (
            <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
              {later.map((e) => (
                <EventCard key={e.slug} event={e} status="upcoming" />
              ))}
            </div>
          ) : null}

          <div className="mt-12 flex items-center justify-between border-b border-line pb-4">
            <h2 className="font-mono text-xs text-orange">Past Events ({past.length})</h2>
            <p className="font-mono text-xs text-muted">80+ at our launch</p>
          </div>
          {past.length ? (
            <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
              {past.map((e) => (
                <EventCard key={e.slug} event={e} status="past" />
              ))}
            </div>
          ) : (
            <p className="mt-6 text-muted">No past events yet.</p>
          )}
        </Container>
      </section>

      <TileStrip label="Events Archive • AWS SBG Cavendish" seed={13} />
    </>
  );
}
