/** A 4×4 pixel square in the five accent colours: the group's mark. Decorative. */
const grid = [
  "o", "g", "b", "p",
  "b", "k", "g", "i",
  "g", "p", "o", "b",
  "i", "o", "p", "g",
] as const;

const fill: Record<(typeof grid)[number], string> = {
  o: "bg-orange",
  g: "bg-green",
  b: "bg-blue",
  p: "bg-purple",
  i: "bg-pink",
  k: "bg-black",
};

export function PixelMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 grid-cols-4 ${className}`} style={{ width: size, height: size }}>
      {grid.map((c, i) => (
        <span key={i} className={fill[c]} />
      ))}
    </span>
  );
}

/** "aws" wordmark with a smile, drawn as simple text + arc. Decorative. */
export function AwsMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 24" className={`h-5 w-auto ${className}`}>
      <text
        x="2"
        y="13"
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="-0.4"
      >
        aws
      </text>
      <path d="M4 17.5c8 4.2 21 4.4 29 .2" stroke="#FF9900" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M30 15.6l3.6 2.2-3.2 2.6" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
