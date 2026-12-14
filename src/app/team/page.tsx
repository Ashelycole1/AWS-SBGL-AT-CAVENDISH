import type { Metadata } from "next";
import { JoinBanner } from "@/components/JoinBanner";
import { RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TeamCard } from "@/components/TeamCard";
import { TileStrip } from "@/components/TileStrip";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "Team",
  description: "The core team of the AWS Student Builder Group at Cavendish University Uganda.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        kicker={`${team.length} core members`}
        title="The core team"
        glyph="three"
        tone="violet"
        seed={7}
        lead={<p>The students who run the AWS Student Builder Group at Cavendish University Uganda.</p>}
      >
        <RouteButton href="/community" variant="solid">
          How the group works
        </RouteButton>
      </PageHero>

      <TileStrip label={`Core team • ${team.length} builders • Cavendish`} seed={9} />

      <section aria-labelledby="team-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading id="team-title" title="Meet the team" glyph="dot" tone="orange" />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <li key={m.name}>
                <TeamCard member={m} index={i} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
