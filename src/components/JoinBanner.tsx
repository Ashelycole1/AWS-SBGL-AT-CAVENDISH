import { ExternalButton, RouteButton } from "./LinkButton";
import { Container } from "./SectionHeading";

/** Join banner (as on the reference): kicker, H2, lead, WhatsApp + Meetup + About Chapter. */
export function JoinBanner() {
  return (
    <section id="join" aria-labelledby="join-title" className="scroll-mt-20 py-16 md:py-20">
      <Container>
        <div className="grid gap-8 border border-line bg-panel p-8 md:p-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-xs text-green-ink">Join Us • Cavendish Builders</p>
            <h2 id="join-title" className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
              Ready to build on AWS with fellow Cavendish students?
            </h2>
            <p className="mt-4 max-w-xl text-[15px] text-muted">
              Join our WhatsApp community, follow us on Meetup, and come to the next workshop, study
              session or watch party.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ExternalButton link="whatsapp" variant="solid" label="Join AWS SBG Cavendish" />
            <ExternalButton link="meetup" label="AWS Meetup Chapter" />
            <RouteButton href="/community">About Chapter</RouteButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
