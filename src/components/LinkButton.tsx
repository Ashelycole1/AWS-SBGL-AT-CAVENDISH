import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import type { ReactNode } from "react";
import { links, type LinkKey } from "@/data/links";

type Variant = "solid" | "outline" | "ghost";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold transition-colors";

const variants: Record<Variant, string> = {
  solid: "bg-accent text-accent-contrast hover:bg-[#ffad33]",
  outline: "border border-line bg-panel text-ink hover:border-ink",
  ghost: "text-accent-ink underline-offset-4 hover:underline",
};

const nudge = "transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none";

/** An internal route (always available). */
export function RouteButton({
  href,
  children,
  variant = "outline",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowRight aria-hidden="true" size={16} className={nudge} />
    </Link>
  );
}

/**
 * An outbound link from links.ts. When the address has not been supplied yet,
 * it renders as a disabled control that says "Coming soon" — never a guess.
 */
export function ExternalButton({
  link,
  variant = "outline",
  label,
  className = "",
}: {
  link: LinkKey;
  variant?: Variant;
  label?: string;
  className?: string;
}) {
  const entry = links[link];
  const text = label ?? entry.label;

  if (!entry.href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title={`${text}: link coming soon`}
        className={`${base} cursor-not-allowed border border-dashed border-line bg-transparent text-muted ${className}`}
      >
        {text}
        <span className="inline-flex items-center gap-1 bg-panel-2 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider">
          <Clock aria-hidden="true" size={11} /> Coming soon
        </span>
      </span>
    );
  }

  return (
    <a
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {text}
      <ArrowUpRight aria-hidden="true" size={16} className={nudge} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
