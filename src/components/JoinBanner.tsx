import { ExternalButton, RouteButton } from "./LinkButton";
import { Container, Kicker } from "./SectionHeading";

/** Call to action: Meetup and WhatsApp (as on the reference), plus the chapter page. */
export function JoinBanner() {
  return (
    <section id="join" aria-labelledby="join-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="relative overflow-hidden border border-line bg-panel p-8 md:p-12">
          <div
            aria-hidden="true"
            className="absolute -right-16 -top-16 h-56 w-56 rotate-12 bg-accent/15 dark:bg-accent/10"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <Kicker>Join the builders · Kampala</Kicker>
              <h2 id="join-title" className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
                Ready to build on AWS with fellow Cavendish students?
              </h2>
              <p className="mt-4 max-w-xl text-muted">
                Join the community, come to the next session, and learn cloud computing by building
                with others.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <ExternalButton link="whatsapp" variant="solid" label="Join on WhatsApp" />
              <ExternalButton link="meetup" label="Follow on Meetup" />
              <RouteButton href="/community">About the chapter</RouteButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
