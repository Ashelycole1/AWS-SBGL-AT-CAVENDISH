import Link from "next/link";
import { ArrowUp, Clock } from "lucide-react";
import { InstagramIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { links, type LinkKey } from "@/data/links";
import { nav, site } from "@/data/site";
import { Logo } from "./Logo";

const socials: { key: LinkKey; Icon: typeof LinkedInIcon }[] = [
  { key: "linkedin", Icon: LinkedInIcon },
  { key: "x", Icon: XIcon },
  { key: "instagram", Icon: InstagramIcon },
];

const columns = [
  { title: "Ecosystem", hrefs: ["/", "/about-aws", "/about-sbg", "/community", "/cavendish"] },
  { title: "Programmes", hrefs: ["/activities", "/events", "/team", "/resources"] },
];

const byHref = Object.fromEntries(nav.map((n) => [n.href, n.label]));

export function SiteFooter() {
  const anySocial = socials.some((s) => links[s.key].href);

  return (
    <footer className="bg-header text-header-ink">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-header-muted">
            A student-led AWS builder community at {site.university}, {site.address}.
          </p>
          <ul className="mt-6 flex gap-2" aria-label="Group social media">
            {socials.map(({ key, Icon }) => {
              const { href, label } = links[key];
              return (
                <li key={key}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-11 w-11 place-items-center border border-white/15 transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon size={18} />
                      <span className="sr-only">{label} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span
                      role="link"
                      aria-disabled="true"
                      title={`${label}: coming soon`}
                      className="grid h-11 w-11 cursor-not-allowed place-items-center border border-dashed border-white/15 text-white/45"
                    >
                      <Icon size={18} />
                      <span className="sr-only">{label}: coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
          {!anySocial ? (
            <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-header-muted">
              <Clock aria-hidden="true" size={12} /> Social channels coming soon
            </p>
          ) : null}
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-sm font-bold">{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.hrefs.map((href) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-9 items-center text-sm text-header-muted transition-colors hover:text-accent"
                  >
                    {byHref[href]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-xs text-header-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © 2026 {site.name}, {site.university}. A student-led community.
          </p>
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 self-start border border-white/15 px-4 text-header-ink transition-colors hover:border-accent hover:text-accent sm:self-auto"
          >
            <ArrowUp aria-hidden="true" size={14} /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
