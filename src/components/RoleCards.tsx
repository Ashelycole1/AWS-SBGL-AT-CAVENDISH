import { team } from "@/data/team";
import { Glyph, pick, toneText, type Tone } from "./Glyph";
import { ExternalButton } from "./LinkButton";

const top: Record<Tone, string> = {
  orange: "border-t-orange",
  blue: "border-t-blue",
  green: "border-t-green",
  purple: "border-t-purple",
  pink: "border-t-pink",
};
const left: Record<Tone, string> = {
  orange: "border-l-orange",
  blue: "border-l-blue",
  green: "border-l-green",
  purple: "border-l-purple",
  pink: "border-l-pink",
};

/** One card per core-team role (the reference's "squad" cards): number, role, lead, join button. */
export function RoleCards() {
  return (
    <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {team.map((m, i) => {
        const g = pick(i, 1);
        return (
          <li key={m.name} className={`flex flex-col border-t-2 bg-panel p-6 ${top[g.tone]}`}>
            <div className="flex items-center justify-between">
              <Glyph {...g} size={30} />
              <span className={`font-mono text-xs ${toneText[g.tone]}`}>Role {String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{m.role}</h3>
            <p className={`mt-3 border-l-2 pl-3 font-mono text-xs font-bold ${left[g.tone]}`}>Lead: {m.name}</p>
            <div className="mt-auto pt-6">
              <ExternalButton link="whatsapp" label="Get Involved" className="w-full" />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
