import type { Metadata } from "next";
import { Compass, GraduationCap, Handshake } from "lucide-react";
import { JoinBanner } from "@/components/JoinBanner";
import { RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Our Chapter",
  description: "The AWS Student Builder Group at Cavendish University Uganda: our mission and roles.",
};

const mission = [
  {
    Icon: GraduationCap,
    title: "Make cloud skills reachable",
    text: "Help Cavendish students take their first steps with AWS and find a clear learning path, all the way to certification.",
  },
  {
    Icon: Compass,
    title: "Learn by building",
    text: "Hands-on workshops and study sessions, where members build with AWS services and learn from each other.",
  },
  {
    Icon: Handshake,
    title: "Connect the community",
    text: "Work with other builder communities in Uganda, as at our re:Invent watch party with partner groups.",
  },
];

export default function CommunityPage() {
  const partners = [...new Set(events.flatMap((e) => e.partners ?? []))];

  return (
    <>
      <PageHero
        kicker="Our chapter"
        title="AWS Student Builder Group, Cavendish"
        glyph="bars"
        tone="indigo"
        seed={3}
        lead={
          <p>
            We are the AWS Student Builder Group at {site.university} in Kampala, launched on 25
            November 2026. We bring students together to learn cloud computing on AWS.
          </p>
        }
      >
        <RouteButton href="/events" variant="solid">
          See our events
        </RouteButton>
        <RouteButton href="/team">Meet the team</RouteButton>
      </PageHero>

      <section aria-labelledby="mission-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading id="mission-title" title="Our mission" glyph="plus" tone="orange" />
          <ul className="grid gap-5 md:grid-cols-3">
            {mission.map(({ Icon, title, text }) => (
              <li key={title} className="border border-line bg-panel p-7">
                <Icon aria-hidden="true" size={26} className="text-accent-ink" />
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
          {partners.length ? (
            <p className="mt-6 font-mono text-sm text-muted">
              Partner communities so far: {partners.join(" · ")}
            </p>
          ) : null}
        </Container>
      </section>

      <TileStrip label="Our chapter • Roles • Kampala" seed={5} />

      <section aria-labelledby="roles-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="roles-title"
            title="Roles in the group"
            lead="A core team runs the group. Each role has a named lead."
            glyph="three"
            tone="violet"
            action={<RouteButton href="/team">Full team page</RouteButton>}
          />
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={m.name} className="bg-panel p-6">
                <p className="font-mono text-xs text-accent-ink">Role {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-semibold">{m.role}</h3>
                <p className="mt-1 text-muted">{m.name}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
