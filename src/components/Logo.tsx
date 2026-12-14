import Link from "next/link";
import { PixelMark } from "./PixelMark";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link
      href="/"
      className="flex h-16 items-center gap-3 pr-5 text-header-ink"
      aria-label="AWS Student Builder Group, Cavendish University: home"
    >
      <PixelMark size={30} />
      <span className={`leading-tight ${compact ? "hidden sm:block" : ""}`}>
        <span className="block font-mono text-[13px] font-bold tracking-tight">
          Student Builder Group
        </span>
        <span className="block font-mono text-[11px] text-accent">Cavendish University</span>
      </span>
    </Link>
  );
}
