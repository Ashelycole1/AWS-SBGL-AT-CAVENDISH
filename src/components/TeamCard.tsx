import { Globe } from "lucide-react";
import { links } from "@/data/links";
import { initials, type TeamMember } from "@/data/team";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const iconFor = (label: string) =>
  label === "LinkedIn" ? <LinkedInIcon size={16} /> : label === "GitHub" ? <GitHubIcon size={16} /> : <Globe aria-hidden="true" size={16} />;

/** Person card: monogram, role badge, name, role. Profiles only where supplied; never contact details. */
export function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const lead = index === 0;
  return (
    <article className="flex h-full flex-col bg-panel p-6">
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className={`grid h-14 w-14 place-items-center font-mono text-lg font-bold ${
            lead ? "bg-accent text-accent-contrast" : "bg-header text-accent"
          }`}
        >
          {initials(member.name)}
        </span>
        <span className="border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
          {lead ? "Lead" : "Core team"}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold">{member.name}</h3>
      <p className="mt-1 font-mono text-sm text-accent-ink">{member.role}</p>
      <p className="mt-1 font-mono text-xs text-muted">Cavendish University Uganda</p>
      {member.links?.length ? (
        <ul className="mt-auto flex gap-2 pt-6" aria-label={`${member.name}: profiles`}>
          {member.links.map((key) => {
            const { href, label } = links[key];
            if (!href) return null;
            return (
              <li key={key}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center border border-line transition-colors hover:border-accent hover:text-accent-ink"
                >
                  {iconFor(label)}
                  <span className="sr-only">
                    {member.name}: {label} (opens in a new tab)
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      ) : null}
    </article>
  );
}
