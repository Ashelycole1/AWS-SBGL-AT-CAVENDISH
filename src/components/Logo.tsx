import Link from "next/link";
import { AwsMark, PixelMark } from "./PixelMark";

/** aws mark + pixel mark + two-line mono name (as on the reference header and footer). */
export function Logo({ compact = false, footer = false }: { compact?: boolean; footer?: boolean }) {
  return (
    <Link
      href="/"
      className="flex h-16 items-center gap-3 text-ink"
      aria-label="AWS Student Builder Group, Cavendish University: home"
    >
      <AwsMark />
      <PixelMark size={32} />
      <span className={`leading-tight ${compact ? "hidden sm:block" : ""}`}>
        <span className="block font-mono text-[13px] font-bold">Student Builder Group</span>
        <span className="block font-mono text-[12px] text-green-ink">
          Cavendish University{footer ? " • 2026" : ""}
        </span>
      </span>
    </Link>
  );
}
