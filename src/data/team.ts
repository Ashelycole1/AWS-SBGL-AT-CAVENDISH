import type { LinkKey } from "./links";

/**
 * Core team. Names and roles from DESIGN.md §4.
 * Do not add email addresses or phone numbers here.
 */
export type TeamMember = {
  name: string;
  role: string;
  /** Keys into links.ts, for members who have supplied public profiles. */
  links?: LinkKey[];
};

export const team: TeamMember[] = [
  {
    name: "Niwasiima Ashelycole",
    role: "Group Lead",
    links: ["leadPortfolio", "leadLinkedin", "leadGithub"],
  },
  { name: "Natozo Patience Martha", role: "Operations Lead" },
  { name: "Egabo Aaron", role: "Program & Project Manager" },
  { name: "Onyango John Steven", role: "Marketing Lead" },
  { name: "Maha Ahmed Farah", role: "Community Lead" },
  { name: "Rwothomio Evans", role: "Partnerships, Resources & Advisor" },
];

export function initials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}
