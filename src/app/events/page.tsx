import type { Metadata } from "next";
import { EventCard } from "@/components/EventCard";
import { EventTicket } from "@/components/EventTicket";
import { ExternalButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, Kicker, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { splitEvents } from "@/data/events";
import { getKampalaToday } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past events of the AWS Student Builder Group at Cavendish University Uganda.",
};

export default async function EventsPage() {
  const today = await getKampalaToday();
  const { upcoming, past } = splitEvents(today);
  const [next, ...later] = upcoming;

  return (
    <>
      <PageHero
        kicker="Events"
        title="Upcoming and past events"
        glyph="ring"
        tone="orange"
        seed={6}
        lead={<p>Everything the group has run since our launch, and what is coming next.</p>}
      >
        <ExternalButton link="meetup" variant="solid" label="Follow on Meetup" />
        <ExternalButton link="whatsapp" label="Join on WhatsApp" />
      </PageHero>

      <section aria-labelledby="upcoming-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="upcoming-title"
            title="Upcoming"
            glyph="plus"
            tone="orange"
            lead={upcoming.length ? undefined : "Nothing scheduled yet. New sessions are announced on Meetup and WhatsApp."}
          />
          <EventTicket event={next} today={today} />
          {later.length ? (
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {later.map((e) => (
                <EventCard key={e.slug} event={e} status="upcoming" />
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      <TileStrip label="Events archive • AWS SBG Cavendish" seed={8} />

      <section aria-labelledby="past-title" className="py-16 md:py-24">
        <Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <SectionHeading id="past-title" title="Past events" glyph="three" tone="violet" />
            <Kicker className="mb-10 hidden sm:block">{past.length} so far</Kicker>
          </div>
          {past.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {past.map((e) => (
                <EventCard key={e.slug} event={e} status="past" />
              ))}
            </div>
          ) : (
            <p className="text-muted">No past events yet.</p>
          )}
        </Container>
      </section>
    </>
  );
}
