import {
  BookOpen,
  Boxes,
  BrainCircuit,
  Database,
  Globe,
  HardDrive,
  Lock,
  Sparkles,
  Tv,
  Users,
  Zap,
} from "lucide-react";
import { NavTile, Tile, TileGrid, TopicCard } from "@/components/Cards";
import { EventRow } from "@/components/EventCard";
import { Glyph, pick } from "@/components/Glyph";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { AwsMark, PixelMark } from "@/components/PixelMark";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { Terminal } from "@/components/Terminal";
import { TileStrip } from "@/components/TileStrip";
import { events, splitEvents } from "@/data/events";
import { site } from "@/data/site";
import { team } from "@/data/team";
import { getKampalaToday } from "@/lib/dates";

const tech = [
  { Icon: Boxes, title: "Compute & Containers", sub: "EC2, ECS, Fargate, EKS" },
  { Icon: HardDrive, title: "Storage & Data Lakes", sub: "Amazon S3, EBS, Glacier" },
  { Icon: Globe, title: "Networking & Edge", sub: "VPC, Route 53, CloudFront" },
  { Icon: Database, title: "Databases", sub: "RDS, Aurora, DynamoDB" },
  { Icon: Lock, title: "Security & IAM", sub: "IAM, KMS, GuardDuty" },
  { Icon: Zap, title: "Serverless", sub: "Lambda, API Gateway, EventBridge" },
  { Icon: BrainCircuit, title: "AI / ML", sub: "SageMaker AI, Rekognition" },
  { Icon: Sparkles, title: "Generative AI", sub: "Amazon Bedrock, Amazon Q" },
];

const sections = [
  { href: "/about-aws", title: "About AWS", blurb: "Cloud fundamentals & service areas" },
  { href: "/about-sbg", title: "Student Builder Groups", blurb: "The global student programme" },
  { href: "/community", title: "AWS SBG Cavendish", blurb: "Chapter mission & roles" },
  { href: "/cavendish", title: "Cavendish University", blurb: "Our campus on Ggaba Road" },
  { href: "/activities", title: "Activities", blurb: "Workshops, study sessions & watch parties" },
  { href: "/events", title: "Events", blurb: "Upcoming & past events" },
  { href: "/team", title: "Our Team", blurb: `${team.length} core members` },
  { href: "/resources", title: "Learning Resources", blurb: "Skill Builder, Builder Center & articles" },
];

export default async function HomePage() {
  const today = await getKampalaToday();
  const { upcoming, past } = splitEvents(today);
  const partners = new Set(events.flatMap((e) => e.partners ?? []));
  const launch = events.find((e) => e.kind === "Launch");

  const stats = [
    { value: String(team.length), label: "Core Team", tone: "text-ink" },
    { value: launch?.attendance?.split(" ")[0] ?? "—", label: "At Our Launch", tone: "text-green-ink" },
    { value: String(events.length), label: "Chapter Events", tone: "text-blue-ink" },
    { value: String(partners.size), label: "Partner Groups", tone: "text-orange" },
  ];

  const recent = [...upcoming.slice(0, 1), ...past].slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative">
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[60px] flex-col items-center justify-between border-r border-line py-8 xl:flex">
          <span className="rotate-180 font-mono text-[10px] tracking-[0.2em] text-muted [writing-mode:vertical-rl]">
            CAVENDISH // AF-SOUTH-1
          </span>
          <span className="flex flex-col gap-2">
            {["bg-orange", "bg-green", "bg-blue", "bg-purple", "bg-pink"].map((c) => (
              <span key={c} className={`h-2 w-2 ${c}`} />
            ))}
          </span>
          <span className="rotate-180 font-mono text-[10px] tracking-[0.2em] text-muted [writing-mode:vertical-rl]">2026</span>
        </div>

        <Container className="grid gap-12 pb-16 pt-12 md:pb-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:pt-16 xl:pl-[120px]">
          <div className="animate-rise">
            <p className="inline-flex flex-wrap items-stretch font-mono text-[13px] sm:text-sm">
              <span className="grid place-items-center border border-line bg-black px-3 py-2 text-white">
                <AwsMark />
              </span>
              <span className="grid place-items-center">
                <PixelMark size={44} />
              </span>
              <span className="flex items-center bg-white px-5 py-2 text-black">Builder Group</span>
              <span className="flex items-center bg-green px-5 py-2 text-black">{site.university}</span>
            </p>
            <h1 className="mt-7 text-[2.3rem] font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
              Build cloud systems together at Cavendish
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              The student-led AWS developer chapter at {site.university} in Kampala. Learn cloud
              computing on AWS through hands-on workshops, study sessions and watch parties.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ExternalButton link="whatsapp" variant="solid" label="Join AWS SBG" />
              <RouteButton href="/about-aws" icon={<span aria-hidden="true" className="font-mono text-green-ink">&gt;_</span>}>
                Explore AWS &amp; Cloud
              </RouteButton>
              <ExternalButton link="meetup" label="Meetup" />
            </div>

            <dl className="mt-9 grid grid-cols-2 border border-line bg-panel sm:grid-cols-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex flex-col-reverse gap-1.5 p-4 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${
                    i === 2 ? "sm:border-l" : ""
                  } border-line`}
                >
                  <dt className="font-mono text-[11px] text-muted">{s.label}</dt>
                  <dd className={`font-mono text-2xl font-bold ${s.tone}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <Terminal />
            <div aria-hidden="true" className="ml-auto mt-6 hidden w-fit grid-cols-5 border border-line sm:grid">
              {Array.from({ length: 20 }, (_, i) =>
                [0, 2, 6, 8, 11, 13, 15, 17].includes(i) ? (
                  <span key={i} className="h-14 w-14" />
                ) : (
                  <Glyph key={i} size={56} {...pick(i, 1)} />
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      <TileStrip label="Student Builder Group • Cavendish University" seed={0} />

      {/* ── Ecosystem ───────────────────────────────────── */}
      <section aria-labelledby="eco-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="eco-title"
            title="Explore the complete ecosystem"
            lead="Understand the technology, global student programme, campus chapter and university behind cloud building at Cavendish. Each topic has its own page."
            pixel
            seed={1}
          />
          <div className="grid gap-px border border-line bg-line md:grid-cols-2">
            <TopicCard
              kicker="Cloud Platform"
              title="Amazon Web Services (AWS)"
              glyph="bowtie"
              tone="orange"
              points={["On-demand compute, storage and databases", "Networking, security and identity", "AI, machine learning and generative AI"]}
              action={<RouteButton href="/about-aws">Explore AWS</RouteButton>}
            >
              Amazon Web Services is Amazon&apos;s cloud platform: computing power, storage, databases
              and much more, used over the internet and paid for as you go.
            </TopicCard>
            <TopicCard
              kicker="Global Student Program"
              title="AWS Student Builder Groups"
              glyph="dumbbell"
              tone="purple"
              points={["Student-led campus communities", "Hands-on building, not just lectures", "Learning paths towards AWS Certification"]}
              action={<RouteButton href="/about-sbg">Discover Student Builder Groups</RouteButton>}
            >
              Student Builder Groups are student-led communities at universities where students
              learn cloud computing on AWS by building together.
            </TopicCard>
            <TopicCard
              kicker="Our Campus Chapter"
              title="AWS SBG — Cavendish"
              glyph="four"
              tone="blue"
              points={["Officially launched on 25 November 2026", `A core team of ${team.length}`, "Workshops, study sessions and watch parties"]}
              action={<RouteButton href="/community">Explore AWS SBG Cavendish</RouteButton>}
            >
              Our student-led chapter at {site.university}, led by Group Lead Niwasiima Ashelycole
              and a core team of builders.
            </TopicCard>
            <TopicCard
              kicker="Host University"
              title={site.university}
              glyph="sparkle"
              tone="green"
              points={["Plot 1469 Ggaba Road, Kampala", "Home of our workshops and events", "Room 112, Block B hosted our launch"]}
              action={<RouteButton href="/cavendish">Discover Cavendish</RouteButton>}
            >
              Our home campus in Kampala, Uganda, where the chapter meets, learns and builds.
            </TopicCard>
          </div>
        </Container>
      </section>

      <TileStrip label="AWS • Student Builder Groups • Cavendish" seed={2} />

      {/* ── Technology areas ────────────────────────────── */}
      <section aria-labelledby="tech-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading
            id="tech-title"
            title="Technology areas we explore"
            glyph="four"
            tone="blue"
            cluster={false}
            action={<RouteButton href="/about-aws">Full AWS Overview</RouteButton>}
          />
          <TileGrid>
            {tech.map(({ Icon, title, sub }) => (
              <Tile key={title} href="/about-aws" icon={<Icon aria-hidden="true" size={16} />} title={title} sub={sub} />
            ))}
          </TileGrid>
        </Container>
      </section>

      <TileStrip label="Compute • Storage • Serverless • Generative AI" seed={3} />

      {/* ── What we do + Recent events ──────────────────── */}
      <section aria-labelledby="recent-title" className="py-16 md:py-20">
        <Container className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading title="What we do as a community" glyph="arc" tone="pink" small cluster={false} />
            <TileGrid cols="sm:grid-cols-2">
              <Tile icon={<span className="font-mono text-sm">&gt;_</span>} title="Hands-On Workshops" sub="Learn AWS by building on campus" />
              <Tile icon={<BookOpen aria-hidden="true" size={16} />} title="Study Sessions" sub="Skill Builder & certification paths" />
              <Tile icon={<Tv aria-hidden="true" size={16} />} title="Watch Parties" sub="Big AWS moments, watched together" />
              <Tile icon={<Users aria-hidden="true" size={16} />} title="Partner Communities" sub="Building with local AWS groups" />
            </TileGrid>
            <RouteButton href="/activities" className="mt-6">
              Explore Activities
            </RouteButton>
          </div>
          <div>
            <SectionHeading id="recent-title" title="Chapter events" glyph="three" tone="orange" small cluster={false} />
            <ul className="border border-line bg-panel">
              {recent.map((e) => (
                <EventRow key={e.slug} event={e} upcoming={e.date >= today} />
              ))}
            </ul>
            <RouteButton href="/events" className="mt-6">
              View Full Events Archive
            </RouteButton>
          </div>
        </Container>
      </section>

      <TileStrip label="Workshops • Study Sessions • Watch Parties" seed={4} />

      {/* ── Navigate every section ──────────────────────── */}
      <section aria-labelledby="nav-title" className="py-16 md:py-20">
        <Container>
          <SectionHeading id="nav-title" title="Navigate every section" glyph="dot" tone="green" seed={5} />
          <TileGrid>
            {sections.map((s, i) => (
              <NavTile key={s.href} href={s.href} title={s.title} blurb={s.blurb} glyph={pick(i, 2).name} tone={pick(i, 2).tone} />
            ))}
          </TileGrid>
        </Container>
      </section>

      <TileStrip label="Explore all 8 pages • AWS SBG Cavendish" seed={5} />

      <JoinBanner />
    </>
  );
}
