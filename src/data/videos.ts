// Free video courses, picked from the AWS SBG IIT Jodhpur resources page
// (https://aws-sbhl-iitj.vercel.app/resources). Titles and channels are the
// ones YouTube itself reports for each video id, not the reference site's.

export type VideoTrack = "Cloud" | "DevOps" | "Security" | "System Design" | "Generative AI";

export type Video = {
  youtubeId: string;
  title: string;
  channel: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  track: VideoTrack;
};

export const videos: Video[] = [
  {
    youtubeId: "7HKot-brXFE",
    title: "AWS Certified Cloud Practitioner Certification Course (CLF-C02)",
    channel: "freeCodeCamp.org",
    duration: "15 h",
    level: "Beginner",
    track: "Cloud",
  },
  {
    youtubeId: "c3Cn4xYfxJY",
    title: "AWS Solutions Architect Associate (SAA-C03) Full Course",
    channel: "freeCodeCamp.org",
    duration: "13 h",
    level: "Intermediate",
    track: "Cloud",
  },
  {
    youtubeId: "TTcyhhH2FWE",
    title: "AWS Certified Developer Associate (DVA-C02) Certification Course",
    channel: "freeCodeCamp.org",
    duration: "13 h",
    level: "Intermediate",
    track: "Cloud",
  },
  {
    youtubeId: "7m_q1ldzw0U",
    title: "AWS Project: Architect and Build an End-to-End AWS Web Application",
    channel: "Tiny Technical Tutorials",
    duration: "1.5 h",
    level: "Intermediate",
    track: "Cloud",
  },
  {
    youtubeId: "3c-iBn73dDE",
    title: "Docker Tutorial for Beginners (Full Course in 3 Hours)",
    channel: "TechWorld with Nana",
    duration: "3 h",
    level: "Beginner",
    track: "DevOps",
  },
  {
    youtubeId: "X48VuDVv0do",
    title: "Kubernetes Tutorial for Beginners (Full Course in 4 Hours)",
    channel: "TechWorld with Nana",
    duration: "4 h",
    level: "Intermediate",
    track: "DevOps",
  },
  {
    youtubeId: "SLB_c_ayRMo",
    title: "Terraform Course: Automate Your AWS Cloud Infrastructure",
    channel: "freeCodeCamp.org",
    duration: "4.5 h",
    level: "Intermediate",
    track: "DevOps",
  },
  {
    youtubeId: "_ZCTvmaPgao",
    title: "AWS IAM Core Concepts You Need to Know",
    channel: "Be A Better Dev",
    duration: "25 min",
    level: "Intermediate",
    track: "Security",
  },
  {
    youtubeId: "g2JOHLHh4rI",
    title: "AWS VPC Beginner to Pro: Virtual Private Cloud Tutorial",
    channel: "freeCodeCamp.org",
    duration: "2.5 h",
    level: "Intermediate",
    track: "Security",
  },
  {
    youtubeId: "m8Icp_Cid5o",
    title: "System Design for Beginners Course",
    channel: "freeCodeCamp.org",
    duration: "2.5 h",
    level: "Beginner",
    track: "System Design",
  },
  {
    youtubeId: "HaEPXoXVf2k",
    title: "re:Invent 2018: Amazon DynamoDB Deep Dive, Advanced Design Patterns",
    channel: "Amazon Web Services",
    duration: "1 h",
    level: "Advanced",
    track: "System Design",
  },
  {
    youtubeId: "2maPaQutcWs",
    title: "Generative AI in AWS: Amazon Bedrock Crash Course",
    channel: "Krish Naik",
    duration: "1.5 h",
    level: "Intermediate",
    track: "Generative AI",
  },
];
