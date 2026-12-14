import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { links, type LinkKey } from "@/data/links";

type Variant = "solid" | "outline";

const base =
  "group inline-flex min-h-[42px] items-center justify-center gap-2 px-5 py-2 text-sm font-semibold transition-colors";

const variants: Record<Variant, string> = {
  solid: "bg-green text-black hover:bg-[#82ee5b]",
  outline: "border border-line bg-bg text-ink hover:border-ink",
};

const nudge = "transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none";

/** An internal route (always available). */
export function RouteButton({
  href,
  children,
  variant = "outline",
  icon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Optional leading icon (e.g. the `>_` terminal glyph). */
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {icon}
      {children}
      {icon ? null : <ArrowRight aria-hidden="true" size={16} className={nudge} />}
    </Link>
  );
}

/**
 * An outbound link from links.ts. When the address has not been supplied yet it
 * keeps the same look but is disabled and carries a "Soon" tag: never a guess.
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
        className={`${base} ${variants[variant]} cursor-not-allowed opacity-60 hover:bg-none ${className}`}
      >
        {text}
        <span
          className={`px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
            variant === "solid" ? "bg-black/15" : "bg-panel-2 text-muted"
          }`}
        >
          Soon
        </span>
        <span className="sr-only">(link coming soon)</span>
      </span>
    );
  }

  return (
    <a href={entry.href} target="_blank" rel="noopener noreferrer" className={`${base} ${variants[variant]} ${className}`}>
      {text}
      <ExternalLink aria-hidden="true" size={14} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
