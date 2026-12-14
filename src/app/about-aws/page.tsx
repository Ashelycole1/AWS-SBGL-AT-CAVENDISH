import type { Metadata } from "next";
import { Boxes, BrainCircuit, Database, Globe, HardDrive, Lock, MapPin, Network, Server } from "lucide-react";
import { FeatureCell } from "@/components/Cards";
import { ExternalButton, RouteButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, Panel } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";
import type { Tone } from "@/components/Glyph";

export const metadata: Metadata = {
  title: "About AWS",
  description: "A plain introduction to Amazon Web Services (AWS) and its main service areas.",
};

const domains: { Icon: typeof Boxes; title: string; sub: string; text: string; tone: Tone }[] = [
  {
    Icon: Boxes,
    title: "Compute & Containers",
    sub: "Amazon EC2, AWS Lambda, Amazon ECS, AWS Fargate, Amazon EKS",
    text: "Virtual servers, functions that run only when called, and managed containers that scale with demand.",
    tone: "orange",
  },
  {
    Icon: HardDrive,
    title: "Storage & Content Delivery",
    sub: "Amazon S3, Amazon EBS, Amazon EFS, Amazon CloudFront",
    text: "Durable object storage, block and file storage, and a content delivery network for fast websites.",
    tone: "green",
  },
  {
    Icon: Network,
    title: "Networking & DNS",
    sub: "Amazon VPC, Amazon Route 53, AWS Direct Connect, Amazon API Gateway",
    text: "Private networks in the cloud, domain names, and front doors for your APIs.",
    tone: "blue",
  },
  {
    Icon: Database,
    title: "Databases & Analytics",
    sub: "Amazon RDS, Amazon Aurora, Amazon DynamoDB, Amazon Redshift",
    text: "Managed relational and NoSQL databases, and a data warehouse for analytics.",
    tone: "purple",
  },
  {
    Icon: Lock,
    title: "Security & Identity",
    sub: "AWS IAM, AWS KMS, AWS WAF, Amazon GuardDuty",
    text: "Control who can do what, encrypt your data, and detect threats.",
    tone: "pink",
  },
  {
    Icon: BrainCircuit,
    title: "AI, ML & Generative AI",
    sub: "Amazon Bedrock, Amazon SageMaker AI, Amazon Q",
    text: "Build with foundation models, and train and run machine-learning models.",
    tone: "green",
  },
];

export default function AboutAwsPage() {
  return (
    <>
      <PageHero
        kicker="Cloud Platform"
        title="Amazon Web Services (AWS)"
        glyph="bowtie"
        tone="orange"
        seed={1}
        lead={<p>On-demand cloud computing: servers, storage, databases, networking and AI services, used over the internet and paid for as you go.</p>}
      >
        <RouteButton href="/resources" variant="solid">
          Start Learning
        </RouteButton>
        <RouteButton href="/about-sbg">
          Discover Student Builder Groups
        </RouteButton>
      </PageHero>

      <TileStrip label="About AWS • Global Cloud Infrastructure" seed={1} />

      <section className="py-16 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Panel className="p-7 md:p-9">
            <p className="font-mono text-xs text-orange">Cloud Computing Fundamentals</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">What is Cloud Computing &amp; Why AWS Matters</h2>
            <p className="mt-4 text-sm leading-relaxed text-soft">
              Cloud computing is the on-demand delivery of computing power, storage, databases,
              applications and other IT resources over the internet, with pay-as-you-go pricing.
              Instead of buying and running physical servers, builders rent exactly the capacity they
              need, in minutes.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              For students, this means you can build and run real projects, like a website, an API
              or a machine-learning experiment, with the same tools companies use.
            </p>
          </Panel>
          <Panel className="p-7 md:p-9">
            <p className="font-mono text-xs text-green-ink">Global Infrastructure</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight md:text-3xl">Regions, Availability Zones &amp; Edge Locations</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                { Icon: MapPin, t: "AWS Regions", d: "Separate geographic areas around the world, each with its own data centres.", c: "text-orange" },
                { Icon: Server, t: "Availability Zones", d: "Isolated locations inside a Region, so apps keep running if one fails.", c: "text-green-ink" },
                { Icon: Globe, t: "Edge Locations", d: "Points close to users that deliver content faster, used by CloudFront and Route 53.", c: "text-blue-ink" },
              ].map(({ Icon, t, d, c }) => (
                <div key={t} className="border border-line bg-bg p-4">
                  <Icon aria-hidden="true" size={15} className={c} />
                  <p className="mt-2 text-[13px] font-semibold">{t}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{d}</p>
                </div>
              ))}
            </div>
          </Panel>
        </Container>
      </section>

      <TileStrip label="Compute • Storage • Databases • Security • AI" seed={2} />

      <section aria-labelledby="domains-title" className="py-16 md:py-20">
        <Container>
          <p className="font-mono text-xs text-muted">Service Ecosystem</p>
          <h2 id="domains-title" className="mt-2 text-3xl font-semibold">Core AWS Service Domains</h2>
          <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {domains.map(({ Icon, title, sub, text, tone }) => (
              <li key={title}>
                <FeatureCell icon={<Icon aria-hidden="true" size={17} />} title={title} sub={sub} tone={tone}>
                  {text}
                </FeatureCell>
              </li>
            ))}
          </ul>

          <Panel className="mt-10 flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-semibold">Ready to practise with free AWS training?</p>
              <p className="mt-1 text-[13px] text-muted">Start with AWS Skill Builder and AWS Builder Center, and join our next workshop.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ExternalButton link="skillBuilder" variant="solid" />
              <RouteButton href="/resources">Open Learning Resources</RouteButton>
            </div>
          </Panel>
        </Container>
      </section>
    </>
  );
}
