import type { Metadata } from "next";
import { Brain, Database, HardDrive, Network, Server, Shield } from "lucide-react";
import { TopicCard } from "@/components/Cards";
import { JoinBanner } from "@/components/JoinBanner";
import { ExternalButton } from "@/components/LinkButton";
import { PageHero } from "@/components/PageHero";
import { Container, SectionHeading } from "@/components/SectionHeading";
import { TileStrip } from "@/components/TileStrip";

export const metadata: Metadata = {
  title: "About AWS",
  description: "A plain introduction to Amazon Web Services (AWS) and its main service areas.",
};

const areas = [
  {
    Icon: Server,
    title: "Compute",
    text: "Run code and applications without buying servers: virtual machines, containers, and functions that run only when called.",
    examples: "Amazon EC2 · AWS Lambda · Amazon ECS",
  },
  {
    Icon: HardDrive,
    title: "Storage",
    text: "Keep files, backups and website assets in durable storage you can reach from anywhere.",
    examples: "Amazon S3 · Amazon EBS",
  },
  {
    Icon: Database,
    title: "Databases",
    text: "Managed relational and NoSQL databases, so you can focus on your app rather than on running database servers.",
    examples: "Amazon RDS · Amazon DynamoDB",
  },
  {
    Icon: Network,
    title: "Networking",
    text: "Private networks, domain names and content delivery that connect your services to each other and to users.",
    examples: "Amazon VPC · Amazon Route 53 · Amazon CloudFront",
  },
  {
    Icon: Shield,
    title: "Security and identity",
    text: "Control who can do what, and protect your accounts and data.",
    examples: "AWS IAM · AWS Key Management Service",
  },
  {
    Icon: Brain,
    title: "AI and machine learning",
    text: "Build, train and use machine-learning models, including generative AI.",
    examples: "Amazon SageMaker AI · Amazon Bedrock",
  },
];

export default function AboutAwsPage() {
  return (
    <>
      <PageHero
        kicker="Cloud platform"
        title="Amazon Web Services (AWS)"
        glyph="cloud"
        tone="orange"
        seed={1}
        lead={
          <p>
            AWS is Amazon’s cloud platform. Instead of buying and running your own servers, you use
            computing power, storage, databases and much more over the internet, and pay for what
            you use.
          </p>
        }
      >
        <ExternalButton link="skillBuilder" variant="solid" label="Learn on AWS Skill Builder" />
        <ExternalButton link="builderCenter" />
      </PageHero>

      <section aria-labelledby="cloud-title" className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading id="cloud-title" title="What is cloud computing?" glyph="cloud" tone="violet" />
            <div className="space-y-4 text-lg text-muted">
              <p>
                Cloud computing means renting IT resources on demand. You can start a server in
                minutes, store data without worrying about disks, and switch things off when you
                no longer need them.
              </p>
              <p>
                For students, this means you can build and run real projects, such as a website, an
                API or a machine-learning experiment, with the same tools companies use.
              </p>
            </div>
          </div>
          <div>
            <SectionHeading title="How AWS is organised" glyph="three" tone="sand" />
            <dl className="divide-y divide-line border border-line bg-panel">
              {[
                ["Regions", "Separate geographic areas around the world where AWS runs its data centres."],
                ["Availability Zones", "Isolated locations inside a Region, so an app can keep running if one fails."],
                ["Edge locations", "Points closer to users that deliver content faster."],
              ].map(([term, def]) => (
                <div key={term} className="p-5">
                  <dt className="font-semibold">{term}</dt>
                  <dd className="mt-1 text-muted">{def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <TileStrip label="Compute • Storage • Databases • AI" seed={2} />

      <section aria-labelledby="areas-title" className="py-16 md:py-24">
        <Container>
          <SectionHeading
            id="areas-title"
            title="Main service areas"
            lead="AWS offers a very large catalogue. These are the areas most students start with."
            glyph="bars"
            tone="orange"
          />
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {areas.map(({ Icon, title, text, examples }) => (
              <li key={title} className="bg-panel p-6">
                <Icon aria-hidden="true" size={22} className="text-accent-ink" />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
                <p className="mt-4 font-mono text-xs text-muted">{examples}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <TopicCard
              kicker="Where to start"
              title="Learn with free AWS training"
              glyph="plus"
              tone="violet"
              action={
                <div className="flex flex-wrap gap-3">
                  <ExternalButton link="skillBuilder" variant="solid" />
                  <ExternalButton link="builderCenter" />
                </div>
              }
            >
              AWS Skill Builder has courses and learning plans, and AWS Builder Center is where the
              builder community shares articles and projects. Our workshops walk you through both.
            </TopicCard>
          </div>
        </Container>
      </section>

      <JoinBanner />
    </>
  );
}
