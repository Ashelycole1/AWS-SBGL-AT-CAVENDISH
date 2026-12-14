import type { Metadata } from "next";
import { BookOpen, Tv, Users } from "lucide-react";
import { FeatureCell } from "@/components/Cards";
import { EventLabs } from "@/components/EventLabs";
import { RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";

export const metadata: Metadata = {
  title: "Activities & Hands-On Labs",
  description: "Workshops, study sessions and watch parties at the AWS Student Builder Group, Cavendish.",
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        kicker="Hands-On Learning"
        title="Activities, Workshops & Watch Parties"
        glyph="arc"
        tone="pink"
        seed={5}
        lead={<p>Practical workshops, study sessions and watch parties designed for student builders at Cavendish University.</p>}
      >
        <RouteButton href="/events" variant="solid">
          Upcoming Events
        </RouteButton>
        <RouteButton href="/resources">Learning Resources</RouteButton>
      </PageHero>

      <TileStrip label="Activities • Workshops • Watch Parties" seed={10} />

      <section className="py-16 md:py-20">
        <Container>
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            <li>
              <FeatureCell icon={<span className="font-mono text-sm">&gt;_</span>} title="Hands-On Workshops" tone="green">
                Guided sessions on campus where we introduce an AWS topic and work through it together,
                like our certification first-steps morning.
              </FeatureCell>
            </li>
            <li>
              <FeatureCell icon={<BookOpen aria-hidden="true" size={17} />} title="Study Sessions" tone="purple">
                Learning together with AWS Skill Builder and AWS Builder Center, and planning a path
                towards AWS Certification.
              </FeatureCell>
            </li>
            <li>
              <FeatureCell icon={<Tv aria-hidden="true" size={17} />} title="Watch Parties" tone="orange">
                Big AWS moments watched and discussed as a group, with time to build, like our
                re:Invent Build &amp; Watch Party.
              </FeatureCell>
            </li>
            <li>
              <FeatureCell icon={<Users aria-hidden="true" size={17} />} title="Partner Communities" tone="blue">
                Co-hosting with AWS User Group Mukono and SBG UICT.
              </FeatureCell>
            </li>
          </ul>
        </Container>
      </section>

      <section aria-labelledby="labs-title" className="pb-16 md:pb-20">
        <Container>
          <SectionHeading
            id="labs-title"
            title="Chapter sessions, lab by lab"
            lead="Every session we have run or announced, with what it covered."
            glyph="link"
            tone="purple"
            seed={3}
          />
          <EventLabs />
        </Container>
      </section>

      <TileStrip label="Learn • Build • Share • Cavendish" seed={11} />
    </>
  );
}
