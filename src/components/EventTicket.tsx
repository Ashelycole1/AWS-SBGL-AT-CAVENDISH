import { CalendarDays, Clock, MapPin } from "lucide-react";
import type { ChapterEvent } from "@/data/events";
import { daysBetween, dayOfMonth, formatLong, monthShort, weekdayShort, year } from "@/lib/dates";
import { ExternalButton } from "./LinkButton";
import { Kicker } from "./SectionHeading";
import { PixelMark } from "./PixelMark";

function countdown(today: string, date: string) {
  const d = daysBetween(today, date);
  if (d === 0) return "Today";
  if (d === 1) return "Tomorrow";
  return `In ${d} days`;
}

/**
 * The signature element: the next event as an admission ticket.
 * Body on the left, a perforated tear-off stub on the right (stacked on phones).
 */
export function EventTicket({ event, today }: { event: ChapterEvent | undefined; today: string }) {
  if (!event) {
    return (
      <div className="border border-dashed border-line bg-panel p-8">
        <Kicker>Next event</Kicker>
        <p className="mt-3 text-2xl font-semibold">To be announced</p>
        <p className="mt-2 text-muted">New sessions are announced on our community channels.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ExternalButton link="meetup" variant="solid" />
          <ExternalButton link="whatsapp" />
        </div>
      </div>
    );
  }

  return (
    <article
      aria-labelledby={`ticket-${event.slug}`}
      className="relative grid overflow-hidden text-ink drop-shadow-[0_18px_40px_rgba(33,22,74,0.18)] md:grid-cols-[1fr_auto_auto]"
    >
      {/* Body */}
      <div className="relative bg-panel p-6 sm:p-8">
        <div className="absolute inset-y-0 left-0 w-1.5 bg-accent" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-3">
          <Kicker>Next event · {event.kind}</Kicker>
          <span className="bg-accent px-2 py-0.5 font-mono text-[11px] font-bold uppercase text-accent-contrast">
            {countdown(today, event.date)}
          </span>
        </div>
        <h3 id={`ticket-${event.slug}`} className="mt-4 text-2xl font-semibold leading-tight sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-3 max-w-xl text-muted">{event.summary}</p>

        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <CalendarDays aria-hidden="true" size={16} className="mt-0.5 text-accent-ink" />
            <div>
              <dt className="sr-only">Date</dt>
              <dd>
                <time dateTime={event.date}>{formatLong(event.date)}</time>
              </dd>
            </div>
          </div>
          {event.time ? (
            <div className="flex items-start gap-2">
              <Clock aria-hidden="true" size={16} className="mt-0.5 text-accent-ink" />
              <div>
                <dt className="sr-only">Time</dt>
                <dd>{event.time}</dd>
              </div>
            </div>
          ) : null}
          <div className="flex items-start gap-2">
            <MapPin aria-hidden="true" size={16} className="mt-0.5 text-accent-ink" />
            <div>
              <dt className="sr-only">Venue</dt>
              <dd>{event.venue}</dd>
            </div>
          </div>
        </dl>

        {event.links?.length ? (
          <div className="mt-7 flex flex-wrap gap-3">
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

      {/* Perforation: dashed line with two punched notches */}
      <div aria-hidden="true" className="relative h-0 md:h-auto md:w-0">
        <span className="absolute left-6 right-6 top-0 border-t-2 border-dashed border-line md:bottom-6 md:left-0 md:right-auto md:top-6 md:border-l-2 md:border-t-0" />
        <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-bg md:-left-3 md:-top-3" />
        <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-bg md:-bottom-3 md:-left-3 md:right-auto md:top-auto" />
      </div>

      {/* Stub */}
      <div className="flex items-center justify-between gap-6 bg-header p-6 text-header-ink md:w-56 md:flex-col md:justify-center md:text-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-accent">{weekdayShort(event.date)}</p>
          <p className="font-mono text-6xl font-bold leading-none md:text-7xl">{dayOfMonth(event.date)}</p>
          <p className="mt-1 font-mono text-sm tracking-[0.2em]">
            {monthShort(event.date)} {year(event.date)}
          </p>
        </div>
        <div className="flex flex-col items-end gap-3 md:items-center">
          <PixelMark size={36} />
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-header-muted">
            Admit one builder
          </p>
          <span className="flex h-8 gap-[3px]" aria-hidden="true">
            {[3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2].map((w, i) => (
              <span key={i} className="bg-header-ink/80" style={{ width: w }} />
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}
