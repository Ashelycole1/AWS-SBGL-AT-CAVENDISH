import { BookOpen, CalendarDays, Presentation, Tv, Users, Library } from "lucide-react";
import { Tile, TileGrid, TopicCard } from "@/components/Cards";
import { EventRow } from "@/components/EventCard";
import { EventTicket } from "@/components/EventTicket";
import { Glyph, glyphNames, toneNames } from "@/components/Glyph";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PixelMark } from "@/components/PixelMark";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { Terminal } from "@/components/Terminal";
import { TileStrip } from "@/components/TileStrip";
import { events, splitEvents } from "@/data/events";
import { site } from "@/data/site";
import { team } from "@/data/team";
import { getKampalaToday } from "@/lib/dates";

export default async function HomePage() {
  const today = await getKampalaToday();
  const { upcoming, past } = splitEvents(today);
  const partners = new Set(events.flatMap((e) => e.partners ?? []));
  const launch = events.find((e) => e.kind === "Launch");

  const stats = [
    { value: String(team.length), label: "Core team", tone: "text-accent-ink" },
    { value: launch?.attendance?.split(" ")[0] ?? "—", label: "At our launch", tone: "text-violet" },
    { value: String(events.length), label: "Events so far", tone: "text-accent-ink" },
    { value: String(partners.size), label: "Partner groups", tone: "text-violet" },
  ];

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 hidden w-20 flex-col items-center justify-between border-r border-line py-10 xl:flex"
        >
          <span className="rotate-180 font-mono text-[11px] tracking-[0.3em] text-muted [writing-mode:vertical-rl]">
            CAVENDISH // KAMPALA
          </span>
          <span className="flex flex-col gap-1.5">
            {toneNames.map((t) => (
              <Glyph key={t} name="dot" tone={t} size={10} className="[&>svg]:hidden" />
            ))}
          </span>
          <span className="rotate-180 font-mono text-[11px] tracking-[0.3em] text-muted [writing-mode:vertical-rl]">
            2026
          </span>
        </div>

        <Container className="grid gap-12 py-12 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center xl:pl-28">
          <div className="animate-rise">
            <p className="inline-flex flex-wrap items-stretch border border-line font-mono text-xs sm:text-sm">
              <span className="grid place-items-center bg-header px-2.5 py-2">
                <PixelMark size={22} />
              </span>
              <span className="flex items-center bg-panel px-4 py-2">Builder Group</span>
              <span className="flex items-center bg-accent px-4 py-2 text-accent-contrast">
                {site.university}
              </span>
            </p>
            <h1 className="mt-7 text-[2.6rem] font-semibold leading-[1.02] sm:text-6xl lg:text-[4.2rem]">
              Build on the cloud, together, at Cavendish
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              The AWS Student Builder Group at {site.university} in Kampala. We learn cloud
              computing on AWS by building with each other: workshops, study sessions and watch
              parties.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalButton link="whatsapp" variant="solid" label="Join on WhatsApp" />
              <ExternalButton link="meetup" label="Follow on Meetup" />
            </div>

            <dl className="mt-10 grid grid-cols-2 border border-line bg-panel sm:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col-reverse p-4 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${
                    i === 2 ? "sm:border-l" : ""
                  } border-line`}
                >
                  <dt className="mt-1 font-mono text-[11px] text-muted">{s.label}</dt>
                  <dd className={`font-mono text-2xl font-bold ${s.tone}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <Terminal />
            <div aria-hidden="true" className="mt-6 hidden grid-cols-5 justify-end sm:grid lg:ml-auto lg:w-fit">
              {Array.from({ length: 10 }, (_, i) =>
                i % 3 === 1 ? (
                  <span key={i} className="h-14 w-14" />
                ) : (
                  <Glyph
                    key={i}
                    size={56}
                    name={glyphNames[(i * 5) % glyphNames.length]}
                    tone={toneNames[i % toneNames.length]}
                    className="animate-tile"
                  />
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Next event (signature ticket) ───────────────── */}
      <section aria-labelledby="next-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="next-title"
            title="Your next session"
            lead="Save the date. Everything we run is listed on the events page."
            glyph="plus"
            tone="orange"
            action={<RouteButton href="/events">All events</RouteButton>}
          />
          <EventTicket event={upcoming[0]} today={today} />
        </Container>
      </section>

      <TileStrip label="Student Builder Group • Cavendish University Uganda" seed={1} />

      {/* ── Section overview ────────────────────────────── */}
      <section aria-labelledby="overview-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="overview-title"
            title="Explore the whole picture"
            lead="The cloud platform, the global student programme, our chapter, and the campus we call home. Each has its own page."
            glyph="three"
            tone="violet"
          />
          <div className="grid gap-5 md:grid-cols-2">
            <TopicCard
              kicker="Cloud platform"
              title="Amazon Web Services (AWS)"
              glyph="cloud"
              tone="orange"
              points={["Compute, storage and databases", "Networking and security", "AI and machine learning"]}
              action={<RouteButton href="/about-aws">About AWS</RouteButton>}
            >
              A plain introduction to what AWS is and the main areas of its services.
            </TopicCard>
            <TopicCard
              kicker="Student programme"
              title="AWS Student Builder Groups"
              glyph="three"
              tone="violet"
              points={["Student-led communities", "Learning by building", "Built around hands-on AWS skills"]}
              action={<RouteButton href="/about-sbg">About the programme</RouteButton>}
            >
              What a Student Builder Group is, and how the programme works.
            </TopicCard>
            <TopicCard
              kicker="Our chapter"
              title="AWS SBG Cavendish"
              glyph="bars"
              tone="indigo"
              points={[`A core team of ${team.length}`, "Launched on 25 November 2026", "Workshops, study sessions, watch parties"]}
              action={<RouteButton href="/community">Our chapter</RouteButton>}
            >
              Our mission, how we are organised, and the roles that keep the group running.
            </TopicCard>
            <TopicCard
              kicker="Home campus"
              title="Cavendish University Uganda"
              glyph="diamond"
              tone="sand"
              points={[site.address]}
              action={<RouteButton href="/cavendish">About Cavendish</RouteButton>}
            >
              Where we meet: the Cavendish University Uganda campus in Kampala.
            </TopicCard>
          </div>

          <h3 className="mb-5 mt-14 font-mono text-sm text-muted">Jump to a page</h3>
          <TileGrid>
            <Tile href="/activities" icon={<Presentation size={20} aria-hidden="true" />} title="Activities" sub="Workshops · study · watch parties" />
            <Tile href="/events" icon={<CalendarDays size={20} aria-hidden="true" />} title="Events" sub="Upcoming and past" />
            <Tile href="/team" icon={<Users size={20} aria-hidden="true" />} title="Team" sub={`${team.length} core members`} />
            <Tile href="/resources" icon={<Library size={20} aria-hidden="true" />} title="Resources" sub="Learning links and articles" />
          </TileGrid>
        </Container>
      </section>

      <TileStrip label="Workshops • Study sessions • Watch parties" seed={4} />

      {/* ── What we do + recent events ──────────────────── */}
      <section aria-labelledby="recent-title" className="py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title="What we do" glyph="quarter" tone="violet" />
            <TileGrid cols="sm:grid-cols-2">
              <Tile icon={<Presentation size={20} aria-hidden="true" />} title="Workshops" sub="Hands-on sessions on campus" />
              <Tile icon={<BookOpen size={20} aria-hidden="true" />} title="Study sessions" sub="Learning paths and certification" />
              <Tile icon={<Tv size={20} aria-hidden="true" />} title="Watch parties" sub="Big AWS moments, together" />
              <Tile icon={<Users size={20} aria-hidden="true" />} title="Community" sub="Building with partner groups" />
            </TileGrid>
            <RouteButton href="/activities" className="mt-6">
              Explore activities
            </RouteButton>
          </div>
          <div>
            <SectionHeading id="recent-title" title="Recent events" glyph="ring" tone="orange" />
            {past.length ? (
              <ul className="border border-line bg-panel">
                {past.slice(0, 3).map((e) => (
                  <EventRow key={e.slug} event={e} />
                ))}
              </ul>
            ) : (
              <p className="border border-line bg-panel p-5 text-muted">No past events yet.</p>
            )}
            <RouteButton href="/events" className="mt-6">
              View all events
            </RouteButton>
          </div>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
