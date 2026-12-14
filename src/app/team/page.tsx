import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RoleCards } from "@/components/RoleCards";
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

      <section aria-labelledby="roles-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="roles-title"
            title={`${team.length} core roles`}
            lead="Each part of the chapter is run by a named lead, so every Cavendish student can build, learn and lead."
            pixel
            seed={2}
            action={
              <Link href="#directory-title" className="inline-flex min-h-11 items-center gap-1.5 text-[13px] text-green-ink hover:underline">
                View all {team.length} members <ArrowRight aria-hidden="true" size={14} />
              </Link>
            }
          />
          <RoleCards />
        </Container>
      </section>

      <TileStrip label="Chapter Roles • Cavendish" seed={19} />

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
