import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Clock, FileText, CirclePlay } from "lucide-react";
import { ExternalButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { links, type LinkKey } from "@/data/links";
import { videos } from "@/data/videos";

export const metadata: Metadata = {
  title: "Learning Resources",
  description: "Learning links and articles from the AWS Student Builder Group at Cavendish.",
};

const portals: { link: LinkKey; text: string }[] = [
  { link: "skillBuilder", text: "Free digital courses, learning plans and AWS Certification preparation" },
  { link: "builderCenter", text: "Articles, projects and discussions from the AWS builder community" },
];

const articles: { link: LinkKey; kicker: string; title: string; text: string }[] = [
  {
    link: "launchArticle",
    kicker: "AWS Builder Center • 25 Nov 2026",
    title: "Introduction to AWS: our official launch",
    text: "How the AWS Student Builder Group at Cavendish launched in Room 112, Block B, with 80+ attendees and a Kahoot quiz.",
  },
  {
    link: "watchPartyArticle",
    kicker: "AWS Builder Center • 2 Dec 2026",
    title: "AWS re:Invent Build & Watch Party Kampala",
    text: "Watching re:Invent and building together at Cavendish, with AWS User Group Mukono and SBG UICT.",
  },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        kicker="Curated Library"
        title="Cloud Learning Resources"
        glyph="ring"
        tone="blue"
        seed={8}
        lead={<p>Where to start learning AWS for free, and our write-ups of chapter events.</p>}
      />

      <TileStrip label="Resources • Skill Builder • Builder Center" seed={16} />

      <section aria-labelledby="portals-title" className="py-12 md:py-14">
        <Container>
          <h2 id="portals-title" className="font-mono text-xs text-green-ink">Official AWS Learning Portals</h2>
          <ul className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2">
            {portals.map(({ link, text }) => {
              const { href, label } = links[link];
              return (
                <li key={link}>
                  <a
                    href={href ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full items-start justify-between gap-4 bg-panel p-5 transition-colors hover:bg-panel-2"
                  >
                    <span>
                      <span className="block text-sm font-semibold">{label}</span>
                      <span className="mt-1 block text-xs text-muted">{text}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={15} className="shrink-0 text-muted group-hover:text-green-ink" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <TileStrip label="Video Courses • Free on YouTube" seed={19} />

      <section aria-labelledby="videos-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="videos-title"
            title="Free video courses"
            lead="Full-length courses and re:Invent talks on cloud, DevOps, security, system design and generative AI. All free on YouTube."
            glyph="ring"
            tone="blue"
            seed={9}
          />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {videos.map(({ youtubeId, title, channel, duration, level, track }) => (
              <li key={youtubeId} className="bg-panel">
                <a
                  href={`https://www.youtube.com/watch?v=${youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col transition-colors hover:bg-panel-2"
                >
                  <span className="relative block aspect-video overflow-hidden border-b border-line bg-panel-2">
                    <Image
                      src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
                    />
                    <span className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-white">
                      <Clock aria-hidden="true" size={10} /> {duration}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="font-mono text-[11px] text-green-ink">
                      {track} • {level}
                    </span>
                    <span className="mt-2 block text-sm font-semibold leading-snug">{title}</span>
                    <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs text-muted">
                      <CirclePlay aria-hidden="true" size={13} className="group-hover:text-green-ink" />
                      {channel}
                    </span>
                    <span className="sr-only">(opens YouTube in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <TileStrip label="Chapter Articles • AWS Builder Center" seed={17} />

      <section aria-labelledby="articles-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="articles-title"
            title="Chapter articles"
            lead="Write-ups of our events on AWS Builder Center. Links appear here as soon as they are published."
            glyph="bowtie"
            tone="orange"
            seed={6}
          />
          <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
            {articles.map(({ link, kicker, title, text }) => (
              <li key={link} className="flex flex-col bg-panel p-6">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] text-muted">{kicker}</p>
                  {links[link].href ? null : (
                    <span className="flex items-center gap-1 border border-line px-2 py-0.5 font-mono text-[10px] text-muted">
                      <Clock aria-hidden="true" size={10} /> Coming soon
                    </span>
                  )}
                </div>
                <FileText aria-hidden="true" size={18} className="mt-5 text-orange" />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
                <div className="mt-auto pt-6">
                  <ExternalButton link={link} label="Read the Article" className="w-full" />
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <TileStrip label="Learn • Read • Build" seed={18} />
    </>
  );
}
