"use client";

import { CircleCheck, Search, SquareTerminal } from "lucide-react";
import { useState } from "react";
import { events, type ChapterEvent } from "@/data/events";
import { ExternalButton } from "./LinkButton";

const kinds = ["All", "Workshop", "Watch party", "Launch"] as const;
type Kind = (typeof kinds)[number];

const kindColour: Record<ChapterEvent["kind"], string> = {
  Workshop: "bg-green",
  "Watch party": "bg-blue",
  Launch: "bg-orange",
};

/** The command shown in each card's terminal panel: the event's own facts. */
function command(e: ChapterEvent) {
  const lines = [
    `aws sbg events describe \\`,
    `  --chapter cavendish \\`,
    `  --date ${e.date} \\`,
    ...(e.time ? [`  --time "${e.time}" \\`] : []),
    `  --venue "${e.venue}"`,
  ];
  return lines.join("\n");
}

/** Reference-style "lab cards" for chapter events, with filter tabs and search. */
export function EventLabs() {
  const [kind, setKind] = useState<Kind>("All");
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const list = [...events]
    .sort((a, b) => b.date.localeCompare(a.date))
    .filter((e) => kind === "All" || e.kind === kind)
    .filter((e) => !query || `${e.title} ${e.summary} ${e.highlights.join(" ")}`.toLowerCase().includes(query));

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter by type" className="flex flex-wrap">
          {kinds.map((k) => {
            const n = k === "All" ? events.length : events.filter((e) => e.kind === k).length;
            const on = kind === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={on}
                onClick={() => setKind(k)}
                className={`-ml-px flex min-h-9 items-center gap-2 border px-3 text-xs first:ml-0 ${
                  on ? "z-10 border-green bg-green font-semibold text-black" : "border-line text-soft hover:text-ink"
                }`}
              >
                {k === "All" ? "All Events" : k}
                <span className={on ? "text-black/70" : "text-muted"}>{n}</span>
              </button>
            );
          })}
        </div>
        <label className="flex min-h-9 items-center gap-2 border border-line px-3 sm:w-72">
          <Search aria-hidden="true" size={14} className="text-muted" />
          <span className="sr-only">Search events</span>
          <input
            type="search"
            value={q}
            onChange={(ev) => setQ(ev.target.value)}
            placeholder="Search events, topics"
            className="w-full bg-transparent font-mono text-xs outline-none placeholder:text-muted"
          />
        </label>
      </div>

      <ul className="mt-6 space-y-6" aria-live="polite">
        {list.map((e) => (
          <li key={e.slug}>
            <article aria-labelledby={`lab-${e.slug}`} className="grid gap-8 border border-line bg-panel p-6 md:p-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
              <div className="min-w-0">
                <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                  <span className="flex items-center gap-1.5 bg-white px-2 py-1 font-bold text-black">
                    <span className={`h-2 w-2 ${kindColour[e.kind]}`} aria-hidden="true" />
                    {e.kind}
                  </span>
                  <span className="border border-line px-2 py-1 text-soft">{e.date}</span>
                  {(e.partners ?? []).map((p) => (
                    <span key={p} className="border border-line px-2 py-1 text-soft">
                      {p}
                    </span>
                  ))}
                </div>
                <h3 id={`lab-${e.slug}`} className="mt-4 text-xl font-semibold md:text-2xl">
                  {e.title}
                </h3>
                {e.speakers?.length ? (
                  <p className="mt-1 font-mono text-[11px] text-muted">By {e.speakers.join(", ")}</p>
                ) : null}
                <p className="mt-3 text-sm leading-relaxed text-soft">
                  {e.summary}
                  {e.attendance ? ` ${e.attendance}.` : ""}
                </p>
                <p className="mt-5 font-mono text-[11px] text-green-ink">Session Highlights</p>
                <ul className="mt-2 space-y-1.5 text-[13px] text-muted">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <CircleCheck aria-hidden="true" size={14} className="mt-0.5 shrink-0 text-green-ink" />
                      {h}
                    </li>
                  ))}
                </ul>
                {e.links?.length ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.links.map((l) => (
                      <ExternalButton key={l} link={l} className="!min-h-9 !px-3 !text-xs" />
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="min-w-0 self-start border border-line bg-black">
                <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                  <span aria-hidden="true" className="flex gap-1">
                    <span className="h-2 w-2 bg-orange" />
                    <span className="h-2 w-2 bg-green" />
                    <span className="h-2 w-2 bg-blue" />
                  </span>
                  <SquareTerminal aria-hidden="true" size={12} className="ml-2 text-[#737373]" />
                  <span className="font-mono text-[11px] text-[#a1a1a1]">terminal lab</span>
                </div>
                <div className="p-4">
                  <p className="font-mono text-[11px] font-bold text-white"># Event details</p>
                  <pre className="mt-3 overflow-x-auto border border-[#262626] bg-[#0a0a0a] p-3 font-mono text-[11px] leading-relaxed text-[#6be63e]">
                    {command(e)}
                  </pre>
                  <p className="mt-3 border-l-2 border-purple pl-3 text-[11px] leading-relaxed text-[#a1a1a1]">
                    <span className="font-bold text-white">Kind:</span> {e.kind} • {e.highlights.join(" • ")}
                  </p>
                </div>
              </div>
            </article>
          </li>
        ))}
        {list.length === 0 ? <li className="border border-line bg-panel p-6 text-sm text-muted">No events match.</li> : null}
      </ul>
    </div>
  );
}
