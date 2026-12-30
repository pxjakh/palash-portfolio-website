const arrows = {
  down: "M8 4c14 4 22 16 19 36m0 0-9-9m9 9 8-10",
  left: "M46 8C34 24 20 30 5 27m0 0 10-8M5 27l11 7",
  right: "M4 8c10 16 24 22 40 19m0 0-10-8m10 8-11 7",
} as const;

/** A handwritten aside with a scribbled arrow. */
export function MarginNote({
  children,
  arrow,
  className = "",
}: {
  children: string;
  arrow: keyof typeof arrows;
  className?: string;
}) {
  return (
    <p
      className={`flex w-fit items-center gap-2 font-hand text-[2rem] leading-[0.9] [-webkit-text-stroke:0.4px] md:text-[2.25rem] text-copper-ink ${
        arrow === "left" ? "flex-row-reverse" : ""
      } ${className}`}
    >
      <span className="-rotate-3">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 48 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-10 shrink-0"
      >
        <path d={arrows[arrow]} />
      </svg>
    </p>
  );
}
