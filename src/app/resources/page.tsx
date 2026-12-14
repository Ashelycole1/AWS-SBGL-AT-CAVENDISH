import type { Metadata } from "next";
import { FileText, GraduationCap, Hammer } from "lucide-react";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import type { LinkKey } from "@/data/links";

export const metadata: Metadata = {
  title: "Resources",
  description: "Learning links and articles from the AWS Student Builder Group at Cavendish.",
};

const learning: { link: LinkKey; Icon: typeof Hammer; text: string; host: string }[] = [
  {
    link: "skillBuilder",
    Icon: GraduationCap,
    text: "AWS’s training centre: courses and learning plans, including preparation for AWS Certification.",
    host: "skillbuilder.aws",
  },
  {
    link: "builderCenter",
    Icon: Hammer,
    text: "The AWS builder community: articles, projects and discussions from builders around the world.",
    host: "builder.aws.com",
  },
];

const articles: { link: LinkKey; title: string; text: string }[] = [
  {
    link: "launchArticle",
    title: "Our official launch",
    text: "Introduction to AWS, 25 November 2026, on AWS Builder Center.",
  },
  {
    link: "watchPartyArticle",
    title: "re:Invent Build & Watch Party Kampala",
    text: "2 December 2026, on AWS Builder Center.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        kicker="Resources"
        title="Learning links and articles"
        glyph="plus"
        tone="sand"
        seed={8}
        lead={<p>Where we learn, and what we have written about our events.</p>}
      />

      <section aria-labelledby="learn-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading id="learn-title" title="Start learning" glyph="cloud" tone="orange" />
          <ul className="grid gap-5 md:grid-cols-2">
            {learning.map(({ link, Icon, text, host }) => (
              <li key={link} className="flex flex-col border border-line bg-panel p-7">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden="true" size={26} className="text-accent-ink" />
                  <span className="font-mono text-xs text-muted">{host}</span>
                </div>
                <p className="mt-4 text-muted">{text}</p>
                <div className="mt-auto pt-6">
                  <ExternalButton link={link} variant="solid" />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <TileStrip label="Learn • Read • Build" seed={10} />

      <section aria-labelledby="articles-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="articles-title"
            title="Articles"
            lead="Write-ups of our events. Links appear here as soon as they are published."
            glyph="bars"
            tone="violet"
          />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {articles.map(({ link, title, text }) => (
              <li key={link} className="flex flex-col bg-panel p-7">
                <FileText aria-hidden="true" size={22} className="text-accent-ink" />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
                <div className="mt-auto pt-6">
                  <ExternalButton link={link} label="Read the article" />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
