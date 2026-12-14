import type { Metadata } from "next";
import { BookOpen, Presentation, Tv } from "lucide-react";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import { events } from "@/data/events";
import type { LinkKey } from "@/data/links";
import { formatShort } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Activities",
  description: "Workshops, study sessions and watch parties at the AWS Student Builder Group, Cavendish.",
};

type Activity = {
  id: string;
  Icon: typeof Presentation;
  title: string;
  text: string;
  /** Slugs of events in events.ts that were this kind of activity. */
  eventSlugs: string[];
  links?: LinkKey[];
};

const activities: Activity[] = [
  {
    id: "workshops",
    Icon: Presentation,
    title: "Workshops",
    text: "Hands-on sessions on campus. We introduce an AWS topic and work through it together, from first steps to building something real.",
    eventSlugs: ["first-step-to-aws-certification", "introduction-to-aws-launch"],
  },
  {
    id: "study-sessions",
    Icon: BookOpen,
    title: "Study sessions",
    text: "Learning together with free AWS training. We use AWS Skill Builder and AWS Builder Center to plan a path towards certification.",
    eventSlugs: ["first-step-to-aws-certification"],
    links: ["skillBuilder", "builderCenter"],
  },
  {
    id: "watch-parties",
    Icon: Tv,
    title: "Watch parties",
    text: "Big AWS moments, watched and discussed as a group, with time to build. Our first was co-hosted with partner communities.",
    eventSlugs: ["reinvent-build-and-watch-party-kampala"],
  },
];

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        kicker="What we do"
        title="Workshops, study sessions and watch parties"
        glyph="quarter"
        tone="violet"
        seed={5}
        lead={<p>Three ways we learn AWS together at Cavendish.</p>}
      >
        <RouteButton href="/events" variant="solid">
          Upcoming events
        </RouteButton>
      </PageHero>

      <section aria-label="Activities" className="py-16 md:py-24">
        <Container className="space-y-6">
          {activities.map(({ id, Icon, title, text, eventSlugs, links }, i) => {
            const related = events
              .filter((e) => eventSlugs.includes(e.slug))
              .sort((a, b) => b.date.localeCompare(a.date));
            return (
              <article
                key={id}
                id={id}
                aria-labelledby={`${id}-title`}
                className="grid scroll-mt-24 gap-8 border border-line bg-panel p-7 md:grid-cols-[auto_1fr_1fr] md:p-10"
              >
                <div className="flex items-start gap-4 md:flex-col">
                  <span className="grid h-14 w-14 place-items-center bg-header text-accent">
                    <Icon aria-hidden="true" size={26} />
                  </span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <div>
                  <h2 id={`${id}-title`} className="text-2xl font-semibold md:text-3xl">
                    {title}
                  </h2>
                  <p className="mt-3 text-muted">{text}</p>
                  {links?.length ? (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {links.map((l) => (
                        <ExternalButton key={l} link={l} />
                      ))}
                    </div>
                  ) : null}
                </div>
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-wider text-muted">From our events</h3>
                  {related.length ? (
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {related.map((e) => (
                        <li key={e.slug} className="py-3">
                          <p className="font-mono text-xs text-accent-ink">{formatShort(e.date)}</p>
                          <p className="font-medium">{e.title}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            );
          })}
        </Container>
      </section>

      <TileStrip label="Learn • Build • Share" seed={7} />
      <JoinBanner />
    </>
  );
}
