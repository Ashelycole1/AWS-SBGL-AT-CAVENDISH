/**
 * Terminal-style art panel (the reference's ASCII panel, redrawn with our own
 * content: a cloud over a skyline, and real facts from DESIGN.md as output).
 */
const art = String.raw`
              .--~~~~--.
         .--~~          ~~--.
       .~     ~ aws ~        ~.
      (    cloud for builders   )
       '~-.__          __.-~'
             ~~~----~~~
      |   |    _|_    |   |  |
   __ | _ |__ |   | __| _ |__|___
  |  ||| ||  ||   ||  ||| ||  |  |
`;

export function Terminal() {
  return (
    <figure
      aria-label="Terminal art: the group initialising at Cavendish University, Kampala"
      className="overflow-hidden border border-white/15 bg-[#0c0920] text-[#f1effb] shadow-2xl"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-white/50">sbg@cavendish: ~</span>
      </div>
      <pre aria-hidden="true" className="overflow-x-auto px-4 pt-3 font-mono text-[10px] leading-tight text-[#ffb84d] sm:text-[11px]">
        {art}
      </pre>
      <div aria-hidden="true" className="space-y-1 px-4 pb-4 font-mono text-[11px] sm:text-xs">
        <p>
          <span className="text-[#8c7cf0]">$</span> sbg init --chapter cavendish
        </p>
        <p className="text-white/60">✓ launched 25 Nov 2026 · 80+ attendees</p>
        <p className="text-white/60">✓ campus: Plot 1469 Ggaba Road, Kampala</p>
        <p>
          <span className="text-[#8c7cf0]">$</span> sbg next
          <span className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-blink bg-[#ff9900]" />
        </p>
      </div>
      <figcaption className="flex justify-between border-t border-white/10 px-4 py-2 font-mono text-[11px] text-white/50">
        <span>Student Builder Group</span>
        <span className="text-[#ff9900]">Kampala, UG</span>
      </figcaption>
    </figure>
  );
}
