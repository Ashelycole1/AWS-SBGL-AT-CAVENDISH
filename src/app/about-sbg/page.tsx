import type { Metadata } from "next";
import { Compass, Hammer, Layers, Users } from "lucide-react";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, Panel } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";

export const metadata: Metadata = {
  title: "About Student Builder Groups",
  description: "What an AWS Student Builder Group is, and how the programme works.",
};

const features = [
  {
    Icon: Users,
    c: "text-purple",
    title: "Student-Led Structure",
    text: "Each group is organised by student leaders on campus, who plan the sessions and look after the community.",
  },
  {
    Icon: Compass,
    c: "text-orange",
    title: "What Leaders Do",
    text: "Leaders run workshops and study sessions, help members find a learning path, and connect with other communities.",
  },
  {
    Icon: Hammer,
    c: "text-green-ink",
    title: "Hands-On Building",
    text: "Sessions focus on doing: members try AWS services for themselves and build real things.",
  },
  {
    Icon: Layers,
    c: "text-blue-ink",
    title: "AWS Ecosystem Support",
    text: "Members learn with AWS Skill Builder and share with the wider builder community on AWS Builder Center.",
  },
];

export default function AboutSbgPage() {
  return (
    <>
      <PageHero
        kicker="Global Student Program"
        title="AWS Student Builder Groups"
        glyph="dumbbell"
        tone="purple"
        seed={2}
        lead={<p>Peer-to-peer, student-led campus communities where university students learn cloud computing on AWS, build real systems and lead together.</p>}
      >
        <RouteButton href="/community" variant="solid">
          Explore AWS SBG Cavendish
        </RouteButton>
        <RouteButton href="/about-aws">About AWS</RouteButton>
      </PageHero>

      <TileStrip label="About Student Builder Groups • Global Program" seed={3} />

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Panel className="p-7 md:p-9">
              <p className="font-mono text-xs text-purple">The Programme</p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">Learning cloud by building, together</h2>
              <p className="mt-4 text-sm leading-relaxed text-soft">
                AWS Student Builder Groups are student-led communities at universities. Instead of
                passive lectures, members learn cloud computing on AWS by building: hands-on
                workshops, study sessions and projects, with peers who are learning too.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Groups use free AWS learning resources such as AWS Skill Builder to plan a path
                towards AWS Certification, and share their work with the wider builder community.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ExternalButton link="builderCenter" />
                <ExternalButton link="skillBuilder" />
              </div>
            </Panel>
            <Panel className="p-7 md:p-9">
              <p className="font-mono text-xs text-green-ink">At Cavendish</p>
              <h2 className="mt-3 text-xl font-semibold">Who Can Take Part?</h2>
              <ul className="mt-5 space-y-3 text-[13px] text-soft">
                {[
                  "Students at Cavendish University Uganda who want to learn cloud computing",
                  "Beginners taking their first steps with AWS",
                  "Builders preparing for AWS Certification",
                ].map((t) => (
                  <li key={t} className="border border-line bg-bg p-3">
                    • {t}
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ Icon, c, title, text }) => (
              <li key={title} className="bg-panel p-6">
                <Icon aria-hidden="true" size={17} className={c} />
                <h3 className="mt-4 text-[15px] font-semibold">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <TileStrip label="Student-Led • Peer Mentored • Cloud Native" seed={4} />
    </>
  );
}
