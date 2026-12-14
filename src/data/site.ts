export const site = {
  name: "AWS Student Builder Group",
  shortName: "AWS SBG Cavendish",
  university: "Cavendish University Uganda",
  address: "Plot 1469 Ggaba Road, Kampala, Uganda",
  city: "Kampala",
  timeZone: "Africa/Kampala",
  description:
    "The AWS Student Builder Group at Cavendish University Uganda: a student-led community learning cloud computing on AWS by building together.",
};

export type NavItem = { href: string; label: string; blurb: string };

/** The nine routes, in the order they appear in menus and the overview grid. */
export const nav: NavItem[] = [
  { href: "/", label: "Home", blurb: "Start here" },
  { href: "/about-aws", label: "About AWS", blurb: "What AWS is and its service areas" },
  { href: "/about-sbg", label: "About Student Builder Groups", blurb: "The global student programme" },
  { href: "/community", label: "AWS SBG Cavendish", blurb: "Our chapter: mission and roles" },
  { href: "/cavendish", label: "About Cavendish", blurb: "Our home campus in Kampala" },
  { href: "/activities", label: "Activities", blurb: "Workshops, study sessions, watch parties" },
  { href: "/events", label: "Events", blurb: "Upcoming and past events" },
  { href: "/team", label: "Team", blurb: "The core team" },
  { href: "/resources", label: "Resources", blurb: "Learning links and articles" },
];

/** Header grouping (as on the reference): Home, About ▾, chapter, Activities, Events, Team, Resources. */
export const headerNav = {
  primary: ["/", "/community", "/activities", "/events", "/team", "/resources"],
  about: ["/about-aws", "/about-sbg", "/cavendish"],
};
