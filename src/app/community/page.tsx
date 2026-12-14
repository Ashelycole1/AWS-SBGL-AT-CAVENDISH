import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { Glyph, pick, toneBorder, toneText } from "@/components/Glyph";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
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
          <ul className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => {
              const g = pick(i, 1);
              return (
                <li key={m.name} className={`border-t-2 bg-panel p-6 ${toneBorder[g.tone]}`}>
                  <div className="flex items-center justify-between">
                    <Glyph {...g} size={30} />
                    <span className={`font-mono text-xs ${toneText[g.tone]}`}>Role {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{m.role}</h3>
                  <p className={`mt-3 border-l-2 pl-3 font-mono text-xs font-bold ${toneBorder[g.tone].replace("border-t-", "border-l-")}`}>
                    Lead: {m.name}
                  </p>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <TileStrip label="Chapter Roles • Cavendish University" seed={7} />
    </>
  );
}
