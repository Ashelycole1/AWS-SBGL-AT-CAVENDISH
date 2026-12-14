import { CalendarDays, Clock, MapPin } from "lucide-react";
import type { ChapterEvent } from "@/data/events";
import { daysBetween, dayOfMonth, formatLong, monthShort, weekdayShort, year } from "@/lib/dates";
import { ExternalButton } from "./LinkButton";
import { PixelMark } from "./PixelMark";

function countdown(today: string, date: string) {
  const d = daysBetween(today, date);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  return `In ${d} days`;
}

/**
 * The next event as an admission ticket (from the design brief), drawn in the
 * reference's black-and-green style: body, perforation, tear-off date stub.
 */
export function EventTicket({ event, today }: { event: ChapterEvent | undefined; today: string }) {
  if (!event) return null;

  return (
    <article aria-labelledby={`ticket-${event.slug}`} className="relative grid overflow-hidden md:grid-cols-[1fr_auto_auto]">
      <div className="relative border border-line bg-panel p-6 sm:p-8 md:border-r-0">
        <div className="absolute inset-y-0 left-0 w-0.5 bg-green" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-3">
          <p className="font-mono text-xs text-green-ink">Next Event • {event.kind}</p>
          <span className="bg-green px-2 py-0.5 font-mono text-[11px] font-bold text-black">
            {countdown(today, event.date)}
          </span>
        </div>
        <h3 id={`ticket-${event.slug}`} className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm text-muted">{event.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-soft">
          <li className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" size={14} className="text-orange" />
            <time dateTime={event.date}>{formatLong(event.date)}</time>
          </li>
          {event.time ? (
            <li className="flex items-center gap-2">
              <Clock aria-hidden="true" size={14} className="text-blue-ink" />
              {event.time}
            </li>
          ) : null}
          <li className="flex items-center gap-2">
            <MapPin aria-hidden="true" size={14} className="text-purple" />
            {event.venue}
          </li>
        </ul>
        {event.links?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {event.links.map((l, i) => (
              <ExternalButton
                key={l}
                link={l}
                variant={i === 0 ? "solid" : "outline"}
                label={l === "meetup" ? "RSVP on Meetup" : undefined}
              />
            ))}
          </div>
        ) : null}
      </div>

      {/* Perforation with two punched notches */}
      <div aria-hidden="true" className="relative h-0 md:h-auto md:w-0">
        <span className="absolute left-6 right-6 top-0 border-t-2 border-dashed border-black/40 md:bottom-6 md:left-0 md:right-auto md:top-6 md:border-l-2 md:border-t-0" />
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-bg" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-bg md:-bottom-3 md:-left-3 md:right-auto md:top-auto" />
      </div>

      <div className="flex items-center justify-between gap-6 bg-green p-6 text-black md:w-52 md:flex-col md:justify-center md:text-center">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.2em]">{weekdayShort(event.date)}</p>
          <p className="font-mono text-6xl font-bold leading-none md:text-7xl">{dayOfMonth(event.date)}</p>
          <p className="mt-1 font-mono text-sm font-bold tracking-[0.2em]">
            {monthShort(event.date)} {year(event.date)}
          </p>
        </div>
        <div className="flex flex-col items-end gap-3 md:items-center">
          <PixelMark size={34} />
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">Admit one builder</p>
        </div>
      </div>
    </article>
  );
}
