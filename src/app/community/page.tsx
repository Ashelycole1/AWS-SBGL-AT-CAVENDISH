import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { RoleCards } from "@/components/RoleCards";
import { Container, Panel, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { site } from "@/data/site";
import { team } from "@/data/team";

export const metadata: Metadata = {
  title: "AWS SBG Cavendish",
  description: "The AWS Student Builder Group at Cavendish University Uganda: our mission and roles.",
};

const pillars = [
  {
    k: "Vision",
    c: "text-green-ink",
    title: "Cloud Skills for Every Student",
    text: "Make cloud computing on AWS approachable for every Cavendish student who wants to learn it.",
  },
  {
    k: "Mission",
    c: "text-blue-ink",
    title: "Learn by Building",
    text: "Hands-on workshops, study sessions and watch parties where members build with AWS and learn from each other.",
  },
  {
    k: "Leadership",
    c: "text-orange",
    title: "Student-Led",
    text: "Run by a core team of Cavendish students, led by Group Lead Niwasiima Ashelycole.",
  },
];

export default function CommunityPage() {
  return (
    <>
      <PageHero
        kicker="Campus Chapter Identity"
        title="AWS Student Builder Group — Cavendish"
        glyph="four"
        tone="blue"
        seed={3}
        lead={<p>Building a hands-on, welcoming cloud community at {site.university} in Kampala, launched on 25 November 2026.</p>}
      >
        <ExternalButton link="whatsapp" variant="solid" label="Join WhatsApp Hub" />
        <RouteButton href="/team">Meet All {team.length} Builders</RouteButton>
      </PageHero>

      <TileStrip label="AWS SBG Cavendish • Build. Learn. Ship." seed={5} />

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.k} className="bg-panel p-7">
                <p className={`font-mono text-xs ${p.c}`}>{p.k}</p>
                <h2 className="mt-3 text-lg font-semibold">{p.title}</h2>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>

          <Panel className="mt-6 p-7">
            <h2 className="text-lg font-semibold">How Cavendish Students Can Take Part</h2>
            <ol className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                "1. Join the WhatsApp community and follow our Meetup group",
                "2. Come to a workshop, study session or watch party",
                "3. Start learning on AWS Skill Builder and AWS Builder Center",
              ].map((t) => (
                <li key={t} className="flex gap-2.5 border border-line bg-bg p-4 text-[13px] text-soft">
                  <CircleCheck aria-hidden="true" size={15} className="mt-px shrink-0 text-green-ink" />
                  {t}
                </li>
              ))}
            </ol>
          </Panel>
        </Container>
      </section>

      <TileStrip label="Vision • Mission • Chapter Leadership" seed={6} />

      <section aria-labelledby="roles-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="roles-title"
            title={`${team.length} core roles`}
            lead="Each part of the chapter has a named lead, so every Cavendish student knows who to talk to."
            pixel
            seed={2}
            action={
              <Link href="/team" className="inline-flex min-h-11 items-center gap-1.5 text-[13px] text-green-ink hover:underline">
                View all {team.length} members <ArrowRight aria-hidden="true" size={14} />
              </Link>
            }
          />
          <RoleCards />
        </Container>
      </section>

      <TileStrip label="Chapter Roles • Cavendish University" seed={7} />
    </>
  );
}
