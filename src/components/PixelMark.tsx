/** A 4×4 pixel square: the group's mark. Decorative, so hidden from screen readers. */
const grid = [
  "t1", "t2", "t3", "t1",
  "t3", "t1", "t4", "t2",
  "t2", "t4", "t1", "t3",
  "t1", "t3", "t2", "t5",
] as const;

const fill: Record<(typeof grid)[number], string> = {
  t1: "bg-t1",
  t2: "bg-t2 dark:bg-[#3a2c7a]",
  t3: "bg-t3",
  t4: "bg-t4",
  t5: "bg-t5",
};

export function PixelMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 grid-cols-4 ${className}`}
      style={{ width: size, height: size }}
    >
      {grid.map((c, i) => (
        <span key={i} className={fill[c]} />
      ))}
    </span>
  );
}
