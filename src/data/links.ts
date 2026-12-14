/**
 * Every outbound link on the site lives here, and only here.
 *
 * Rules (from DESIGN.md §5):
 * - Use only addresses that have been supplied. Never guess one.
 * - A link that is `null` renders as a disabled "Coming soon" control.
 *   To switch one on, paste the address in and nothing else needs to change.
 */
export type LinkEntry = {
  label: string;
  href: string | null;
};

export const links = {
  // Community
  meetup: { label: "Meetup group", href: null },
  whatsapp: { label: "WhatsApp community", href: null },

  // Articles on AWS Builder Center
  launchArticle: { label: "Launch article", href: null },
  watchPartyArticle: { label: "Watch Party article", href: null },

  // Group socials (only if they exist)
  linkedin: { label: "LinkedIn", href: null },
  x: { label: "X", href: null },
  instagram: { label: "Instagram", href: null },

  // Group Lead
  leadPortfolio: { label: "Portfolio", href: "https://ashelycole.dev" },
  leadLinkedin: {
    label: "LinkedIn",
    href: "https://linkedin.com/in/niwasiima-ashelycole-091698390",
  },
  leadGithub: { label: "GitHub", href: "https://github.com/Ashelycole1" },

  // AWS learning
  builderCenter: { label: "AWS Builder Center", href: "https://builder.aws.com" },
  skillBuilder: { label: "AWS Skill Builder", href: "https://skillbuilder.aws" },
} satisfies Record<string, LinkEntry>;

export type LinkKey = keyof typeof links;
