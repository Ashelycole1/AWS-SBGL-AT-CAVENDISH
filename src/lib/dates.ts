import { cacheLife } from "next/cache";
import { site } from "@/data/site";

/**
 * Today's date in Kampala as YYYY-MM-DD. Cached for hours, so pages stay
 * prerendered while "next event" and "upcoming/past" still roll over by
 * themselves after an event day passes.
 */
export async function getKampalaToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** Parse a YYYY-MM-DD string as a calendar day (no timezone drift). */
function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(parts(iso));

export const formatLong = (iso: string) =>
  fmt(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const formatShort = (iso: string) => fmt(iso, { day: "numeric", month: "short", year: "numeric" });
export const dayOfMonth = (iso: string) => fmt(iso, { day: "2-digit" });
export const monthShort = (iso: string) => fmt(iso, { month: "short" }).toUpperCase();
export const weekdayShort = (iso: string) => fmt(iso, { weekday: "short" }).toUpperCase();
export const year = (iso: string) => fmt(iso, { year: "numeric" });

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string) {
  return Math.round((parts(to).getTime() - parts(from).getTime()) / 86_400_000);
}
