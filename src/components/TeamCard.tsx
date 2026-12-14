import { Globe } from "lucide-react";
import { links } from "@/data/links";
import { initials, type TeamMember } from "@/data/team";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const iconFor = (label: string) =>
  label === "LinkedIn" ? (
    <LinkedInIcon size={15} />
  ) : label === "GitHub" ? (
    <GitHubIcon size={15} />
  ) : (
    <Globe aria-hidden="true" size={15} />
  );

export const isLead = (m: TeamMember) => /\bLead\b/.test(m.role);

/** Person card (reference layout). Profiles only where supplied; never contact details. */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article className="flex h-full flex-col bg-panel p-6">
      <div className="flex items-start justify-between">
        <span aria-hidden="true" className="grid h-11 w-11 place-items-center border border-line font-mono text-sm font-bold text-green-ink">
          {initials(member.name)}
        </span>
        <span className="border border-line px-2 py-1 font-mono text-[11px] text-soft">
          {isLead(member) ? "Lead" : "Core Team"}
        </span>
      </div>
      <h3 className="mt-5 text-lg font-semibold">{member.name}</h3>
      <p className="mt-1 font-mono text-xs text-green-ink">{member.role}</p>
      <p className="mt-1 font-mono text-[11px] text-muted">Core Team • AWS SBG Cavendish</p>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
        <span className="font-mono text-[11px] text-muted">Cavendish University</span>
        {member.links?.length ? (
          <ul className="flex gap-1.5" aria-label={`${member.name}: profiles`}>
            {member.links.map((key) => {
              const { href, label } = links[key];
              if (!href) return null;
              return (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-8 w-8 place-items-center border border-line text-soft transition-colors hover:border-green hover:text-green-ink"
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
      </div>
    </article>
  );
}
