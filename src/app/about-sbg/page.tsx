import type { Metadata } from "next";
import { Hammer, Megaphone, Sprout, Users } from "lucide-react";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";

export const metadata: Metadata = {
  title: "About Student Builder Groups",
  description: "What an AWS Student Builder Group is, and how the programme works.",
};

const pillars = [
  {
    Icon: Users,
    title: "Student-led",
    text: "Each group is run by students at its own university, who plan the sessions and look after the community.",
  },
  {
    Icon: Hammer,
    title: "Learning by building",
    text: "The focus is on doing: hands-on sessions where members try AWS services for themselves.",
  },
  {
    Icon: Sprout,
    title: "A path to skills",
    text: "Members use AWS learning resources, such as AWS Skill Builder, to build skills and work towards certification.",
  },
  {
    Icon: Megaphone,
    title: "Part of a wider community",
    text: "Groups share what they build and learn with other builders, for example through AWS Builder Center, and team up with other local communities.",
  },
];

export default function AboutSbgPage() {
  return (
    <>
      <PageHero
        kicker="Student programme"
        title="AWS Student Builder Groups"
        glyph="three"
        tone="violet"
        seed={2}
        lead={
          <p>
            AWS Student Builder Groups are student-led communities at universities, where students
            learn cloud computing on AWS by building things together.
          </p>
        }
      >
        <RouteButton href="/community" variant="solid">
          Our group at Cavendish
        </RouteButton>
        <ExternalButton link="builderCenter" />
      </PageHero>

      <section aria-labelledby="how-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="how-title"
            title="How a group works"
            lead="Four ideas shape every Student Builder Group, including ours."
            glyph="bars"
            tone="orange"
          />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {pillars.map(({ Icon, title, text }, i) => (
              <li key={title} className="bg-panel p-7">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" size={24} className="text-accent-ink" />
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <TileStrip label="Student-led • Hands-on • Community" seed={3} />

      <section aria-labelledby="local-title" className="py-16 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionHeading
              id="local-title"
              title="The programme at Cavendish"
              lead="Our group launched on 25 November 2026 and runs workshops, study sessions and watch parties on campus."
              glyph="diamond"
              tone="sand"
            />
          </div>
          <div className="flex flex-wrap gap-3 lg:mb-10">
            <RouteButton href="/activities">What we do</RouteButton>
            <RouteButton href="/team">Meet the team</RouteButton>
          </div>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
