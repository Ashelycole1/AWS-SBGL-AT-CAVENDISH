"use client";

import { ChevronDown, ChevronUp, Search, ShieldCheck, Users, Workflow } from "lucide-react";
import { useId, useState } from "react";
import { team } from "@/data/team";
import { isLead, TeamCard } from "./TeamCard";

const filters = [
  { id: "all", label: "All Members", Icon: Users, test: () => true },
  { id: "leads", label: "Leads", Icon: ShieldCheck, test: isLead },
  { id: "management", label: "Management & Advisory", Icon: Workflow, test: (m: (typeof team)[number]) => !isLead(m) },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Directory toolbar (filter tabs with counts, search, collapse) + person-card grid. */
export function TeamDirectory() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(true);
  const gridId = useId();

  const active = filters.find((f) => f.id === filter)!;
  const q = query.trim().toLowerCase();
  const shown = team.filter(
    (m) => active.test(m) && (!q || m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)),
  );

  return (
    <div>
      <div className="flex flex-col gap-3 border border-line bg-panel p-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter members" className="flex flex-wrap gap-1">
          {filters.map(({ id, label, Icon, test }) => {
            const selected = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(id)}
                className={`flex min-h-9 items-center gap-2 border px-3 text-[13px] font-medium transition-colors ${
                  selected ? "border-green bg-green text-black" : "border-line text-soft hover:text-ink"
                }`}
              >
                <Icon aria-hidden="true" size={14} />
                {label}
                <span className={`font-mono text-[11px] ${selected ? "text-black/70" : "text-muted"}`}>
                  {team.filter(test).length}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex gap-2">
          <label className="flex min-h-9 flex-1 items-center gap-2 border border-line px-3 lg:w-64 lg:flex-none">
            <Search aria-hidden="true" size={14} className="text-muted" />
            <span className="sr-only">Search members</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search member or role"
              className="w-full bg-transparent font-mono text-xs text-ink outline-none placeholder:text-muted"
            />
          </label>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={gridId}
            onClick={() => setOpen((o) => !o)}
            className="flex min-h-9 items-center gap-1.5 border border-line px-3 text-[13px] font-semibold"
          >
            {open ? "Collapse" : "Expand"}
            {open ? <ChevronUp aria-hidden="true" size={14} /> : <ChevronDown aria-hidden="true" size={14} />}
          </button>
        </div>
      </div>

      <p className="mt-5 text-[13px] text-muted" aria-live="polite">
        Showing {shown.length} of {team.length} members ({active.label})
      </p>

      <div id={gridId} hidden={!open} className="mt-4">
        {shown.length ? (
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((m) => (
              <li key={m.name}>
                <TeamCard member={m} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="border border-line bg-panel p-6 text-sm text-muted">No members match that search.</p>
        )}
      </div>
    </div>
  );
}
