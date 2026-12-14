import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TeamDirectory } from "@/components/TeamDirectory";
import { TileStrip } from "@/components/TileStrip";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: `Our Team (${team.length} Builders)`,
  description: "The core team of the AWS Student Builder Group at Cavendish University Uganda.",
};

export default function TeamPage() {
  const lead = team[0];
  return (
    <>
      <PageHero
        kicker={`${team.length} Core Builders`}
        title="Leadership & Team Directory"
        glyph="four"
        tone="green"
        seed={7}
        lead={
          <p>
            Meet our Group Lead {lead.name} and the core team running the AWS Student Builder Group
            at Cavendish University Uganda.
          </p>
        }
      />

      <TileStrip label={`Our Team • ${team.length} Builders • Cavendish`} seed={14} />

      <section aria-labelledby="directory-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="directory-title"
            title="Leadership & Team Directory"
            lead={`Meet the ${team.length} student organisers leading the chapter at Cavendish University.`}
            glyph="sparkle"
            tone="green"
            seed={4}
          />
          <TeamDirectory />
        </Container>
      </section>

      <TileStrip label="Core Team • Cavendish University" seed={15} />
    </>
  );
}
