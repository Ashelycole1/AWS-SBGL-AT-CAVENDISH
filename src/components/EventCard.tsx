import { CalendarDays, Clock, MapPin, Mic, Users } from "lucide-react";
import type { ChapterEvent } from "@/data/events";
import { formatShort, weekdayShort } from "@/lib/dates";
import { ExternalButton } from "./LinkButton";

const cap = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

/** "Sun, 21 Dec 2026" style date. */
export const eventDate = (iso: string) => `${cap(weekdayShort(iso))}, ${formatShort(iso)}`;

/** Event card for /events (reference layout: tag, place, title, text, meta row, full-width button). */
export function EventCard({ event, status }: { event: ChapterEvent; status: "upcoming" | "past" }) {
  const primary = event.links?.[0];
  return (
    <article aria-labelledby={`event-${event.slug}`} className="flex flex-col bg-panel p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="border border-green/40 bg-green/10 px-2 py-0.5 font-mono text-[11px] text-green-ink">
          {event.kind}
        </span>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <MapPin aria-hidden="true" size={12} />
          {status === "upcoming" ? "Upcoming" : "Cavendish"}
        </span>
      </div>
      <h3 id={`event-${event.slug}`} className="mt-4 text-lg font-semibold leading-snug">
        {event.title}
      </h3>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        {event.summary}
        {event.attendance ? ` Attended by ${event.attendance.replace(" attendees", "")} builders.` : ""}
      </p>

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-soft">
        <li className="flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" size={13} className="text-orange" />
          <time dateTime={event.date}>{eventDate(event.date)}</time>
        </li>
        {event.time ? (
          <li className="flex items-center gap-1.5">
            <Clock aria-hidden="true" size={13} className="text-blue-ink" />
            {event.time}
          </li>
        ) : null}
        {event.attendance ? (
          <li className="flex items-center gap-1.5">
            <Users aria-hidden="true" size={13} className="text-green-ink" />
            {event.attendance}
          </li>
        ) : null}
        <li className="flex items-center gap-1.5">
          <MapPin aria-hidden="true" size={13} className="text-purple" />
          {event.venue}
        </li>
      </ul>
      {event.partners?.length ? (
        <p className="mt-3 text-xs text-muted">With {event.partners.join(" and ")}</p>
      ) : null}
      {event.speakers?.length ? (
        <p className="mt-3 flex gap-1.5 text-xs text-muted">
          <Mic aria-hidden="true" size={13} className="mt-px shrink-0 text-pink" />
          Speakers: {event.speakers.join(", ")}
        </p>
      ) : null}

      {primary ? (
        <div className="mt-auto pt-5">
          <ExternalButton
            link={primary}
            className="w-full"
            label={primary === "meetup" ? "View on AWS Meetup" : primary.endsWith("Article") ? "Read the write-up" : undefined}
          />
        </div>
      ) : null}
    </article>
  );
}

/** Compact row for the home page's chapter-events list. */
export function EventRow({ event, upcoming = false }: { event: ChapterEvent; upcoming?: boolean }) {
  return (
    <li className="border-b border-line p-5 last:border-b-0">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-green-ink">
            <time dateTime={event.date}>{eventDate(event.date)}</time>
            {event.time ? ` • ${event.time}` : ""}
          </p>
          <p className="mt-1 text-sm font-semibold">{event.title}</p>
          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted">
            <MapPin aria-hidden="true" size={12} /> {event.venue}
          </p>
        </div>
        <p className="shrink-0 text-right text-xs text-muted">
          {upcoming ? <span className="text-green-ink">Upcoming</span> : event.attendance ?? ""}
        </p>
      </div>
    </li>
  );
}
