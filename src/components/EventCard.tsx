import { CalendarDays, Clock, MapPin, Mic, Users } from "lucide-react";
import type { ChapterEvent } from "@/data/events";
import { formatLong, formatShort } from "@/lib/dates";
import { ExternalButton } from "./LinkButton";

/** Full card for /events. */
export function EventCard({ event, status }: { event: ChapterEvent; status: "upcoming" | "past" }) {
  return (
    <article
      aria-labelledby={`event-${event.slug}`}
      className="flex flex-col border border-line bg-panel p-6 transition-colors hover:border-accent sm:p-7"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="border border-accent-ink/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent-ink">
          {event.kind}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {status === "upcoming" ? "Upcoming" : "Past"}
        </span>
      </div>
      <h3 id={`event-${event.slug}`} className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">
        {event.title}
      </h3>
      <p className="mt-2 text-muted">{event.summary}</p>

      <ul className="mt-5 space-y-2 text-sm">
        <li className="flex gap-2">
          <CalendarDays aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
          <time dateTime={event.date}>{formatLong(event.date)}</time>
        </li>
        {event.time ? (
          <li className="flex gap-2">
            <Clock aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
            {event.time}
          </li>
        ) : null}
        <li className="flex gap-2">
          <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
          {event.venue}
        </li>
        {event.attendance ? (
          <li className="flex gap-2">
            <Users aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
            {event.attendance}
          </li>
        ) : null}
        {event.partners?.length ? (
          <li className="flex gap-2">
            <Users aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
            With {event.partners.join(" and ")}
          </li>
        ) : null}
        {event.speakers?.length ? (
          <li className="flex gap-2">
            <Mic aria-hidden="true" size={16} className="mt-0.5 shrink-0 text-accent-ink" />
            <span>Speakers: {event.speakers.join(", ")}</span>
          </li>
        ) : null}
      </ul>

      {event.highlights.length ? (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Highlights">
          {event.highlights.map((h) => (
            <li key={h} className="bg-panel-2 px-2 py-1 font-mono text-[11px]">
              {h}
            </li>
          ))}
        </ul>
      ) : null}

      {event.links?.length ? (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {event.links.map((l) => (
            <ExternalButton key={l} link={l} label={l === "meetup" ? "RSVP on Meetup" : undefined} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

/** Compact row for the home page's recent-events list. */
export function EventRow({ event }: { event: ChapterEvent }) {
  return (
    <li className="border-b border-line p-5 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-xs text-accent-ink">
            <time dateTime={event.date}>{formatShort(event.date)}</time>
            {event.time ? ` · ${event.time}` : ""}
          </p>
          <p className="mt-1 font-semibold">{event.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
            <MapPin aria-hidden="true" size={14} /> {event.venue}
          </p>
        </div>
        {event.attendance ? (
          <p className="shrink-0 text-right text-sm text-muted">{event.attendance}</p>
        ) : null}
      </div>
    </li>
  );
}
