/**
 * Terminal-style ASCII art panel, as on the reference hero, with our own art:
 * a cloud over Kampala's hills. '#' is drawn bright, ':' '.' and quotes in blue.
 */
const art = [
  "                         .:####:.",
  "                     .:############:.       .:###:.",
  "                  .:##################:. .:#######:.",
  "                 :##########################:########:",
  "                :####################################::.",
  "                 ':################################::'",
  "                    ''::::::::::::::::::::::::::''",
  "",
  "                              |",
  "                             /#\\",
  "                            /###\\",
  "              .:##:.       |#####|        .:###:.",
  "           .:#######:.   .:#######:.   .:########:.",
  "        .:#############:.:#########:.:############:::.",
  "     .:################################################::.",
  "   :#####################################::::::::::::::::::::.",
  "  :##################################::::::::::::::::::::::::::.",
  " :##############################::::::::::::::::::::::::::::::::.",
];

function Line({ text }: { text: string }) {
  // Split into runs of bright ('#') and dim (everything else) characters.
  const runs = text.match(/#+|[^#]+/g) ?? [""];
  return (
    <span className="block whitespace-pre">
      {runs.map((r, i) =>
        r.startsWith("#") ? (
          <span key={i} className="text-[#e5e5e5]">
            {r}
          </span>
        ) : (
          <span key={i} className="text-[#5aa9ff]">
            {r}
          </span>
        ),
      )}
      {"​"}
    </span>
  );
}

export function Terminal() {
  return (
    <figure
      aria-label="ASCII art of a cloud over the hills of Kampala"
      className="border border-line bg-[#050505] p-6 text-white"
    >
      <pre aria-hidden="true" className="overflow-hidden font-mono text-[8px] leading-[1.15] sm:text-[10px]">
        {art.map((l, i) => (
          <Line key={i} text={l} />
        ))}
      </pre>
      <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-white/10 pt-4 font-mono text-[11px]">
        <span className="text-[#a1a1a1]">
          $ aws sbg init --chapter cavendish
          <span aria-hidden="true" className="ml-1 inline-block h-3 w-1.5 translate-y-0.5 animate-blink bg-[#6be63e]" />
        </span>
        <span className="shrink-0 whitespace-nowrap text-[#6be63e]">af-south-1</span>
      </figcaption>
    </figure>
  );
}
