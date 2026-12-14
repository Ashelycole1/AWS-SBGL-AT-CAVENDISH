import type { LinkKey } from "./links";

/**
 * Chapter events. Add a new object to this list to publish an event: the home
 * page ticket, the recent-events list and /events all read from here.
 *
 * `date` is the calendar day in Kampala (YYYY-MM-DD). Leave `time` out when it
 * has not been announced; never guess it.
 */
export type ChapterEvent = {
  slug: string;
  date: string;
  time?: string;
  title: string;
  kind: "Workshop" | "Watch party" | "Launch";
  venue: string;
  summary: string;
  highlights: string[];
  partners?: string[];
  speakers?: string[];
  attendance?: string;
  /** Keys into links.ts: shown as buttons, or "coming soon" until supplied. */
  links?: LinkKey[];
};

export const events: ChapterEvent[] = [
  {
    slug: "first-step-to-aws-certification",
    date: "2026-12-21",
    time: "9:00 AM – 1:00 PM",
    title: "Your First Step to AWS Certification",
    kind: "Workshop",
    venue: "Cavendish University Uganda",
    summary:
      "A hands-on morning to set up your learning path: a walkthrough of AWS Builder Center and AWS Skill Builder.",
    highlights: ["AWS Builder Center walkthrough", "AWS Skill Builder walkthrough"],
    links: ["meetup", "builderCenter", "skillBuilder"],
  },
  {
    slug: "reinvent-build-and-watch-party-kampala",
    date: "2026-12-02",
    title: "AWS re:Invent Build & Watch Party Kampala",
    kind: "Watch party",
    venue: "Cavendish University Uganda",
    summary:
      "Watching AWS re:Invent together and building alongside it, hosted at Cavendish with partner communities.",
    highlights: ["Co-hosted with partner communities"],
    partners: ["AWS User Group Mukono", "SBG UICT"],
    links: ["watchPartyArticle"],
  },
  {
    slug: "introduction-to-aws-launch",
    date: "2026-11-25",
    title: "Introduction to AWS (official launch)",
    kind: "Launch",
    venue: "Room 112, Block B, Cavendish University Uganda",
    summary:
      "The official launch of the AWS Student Builder Group at Cavendish, with an introduction to AWS and a Kahoot quiz.",
    highlights: ["Introduction to AWS", "Kahoot quiz"],
    speakers: [
      "Egabo Aaron",
      "Jey Daniel",
      "Katuluba Paul",
      "Niwasiima Ashelycole",
    ],
    attendance: "80+ attendees",
    links: ["launchArticle"],
  },
];

/** Newest first. */
export function sortedEvents(list: ChapterEvent[] = events) {
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}

/** Split into upcoming (soonest first) and past (newest first) for a given Kampala day. */
export function splitEvents(today: string, list: ChapterEvent[] = events) {
  const upcoming = list
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = list
    .filter((e) => e.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}
