import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { links, type LinkKey } from "@/data/links";
import { nav, site } from "@/data/site";
import { InstagramIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { Logo } from "./Logo";

const socials: { key: LinkKey; Icon: typeof LinkedInIcon }[] = [
  { key: "linkedin", Icon: LinkedInIcon },
  { key: "x", Icon: XIcon },
  { key: "instagram", Icon: InstagramIcon },
];

const columns = [
  { title: "Ecosystem", hrefs: ["/", "/about-aws", "/about-sbg", "/community", "/cavendish"] },
  { title: "Programs & Hub", hrefs: ["/activities", "/events", "/team", "/resources"] },
];

const byHref = Object.fromEntries(nav.map((n) => [n.href, n.label]));

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-14 sm:px-10 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo footer />
          <p className="mt-3 max-w-md text-sm leading-relaxed text-soft">
            Student-led AWS developer community at {site.university} in Kampala, learning cloud
            computing on AWS by building together.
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
                      className="grid h-[34px] w-[34px] place-items-center border border-line text-soft transition-colors hover:border-green hover:text-green-ink"
                    >
                      <Icon size={15} />
                      <span className="sr-only">{label} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span
                      role="link"
                      aria-disabled="true"
                      title={`${label}: coming soon`}
                      className="grid h-[34px] w-[34px] cursor-not-allowed place-items-center border border-line text-muted opacity-60"
                    >
                      <Icon size={15} />
                      <span className="sr-only">{label}: coming soon</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-mono text-[13px] font-bold">{col.title}</h2>
            <ul className="mt-4 space-y-0.5">
              {col.hrefs.map((href) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-7 items-center text-sm text-soft transition-colors hover:text-green-ink">
                    {byHref[href]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="flex flex-col gap-4 border-t border-line py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AWS Student Builder Group, Cavendish University Uganda. Student-led community.</p>
          <a
            href="#top"
            className="inline-flex min-h-[30px] items-center gap-2 self-start border border-line px-3 text-ink transition-colors hover:border-green hover:text-green-ink sm:self-auto"
          >
            <ArrowUp aria-hidden="true" size={13} /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
