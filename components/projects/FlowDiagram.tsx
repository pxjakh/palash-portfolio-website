import type { ProjectFlow } from "@/data/types";

function Connector({ count, direction }: { count: number; direction: "in" | "out" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="h-full w-full"
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => {
        const y = ((i + 0.5) / count) * 100;
        const d =
          direction === "in"
            ? `M0 ${y}C55 ${y} 45 50 100 50`
            : `M0 50C55 50 45 ${y} 100 ${y}`;
        return (
          <path
            key={d}
            d={d}
            fill="none"
            stroke={direction === "in" ? "var(--teal)" : "var(--copper)"}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            className="flow-line"
          />
        );
      })}
    </svg>
  );
}

function Column({ items }: { items: string[] }) {
  return (
    <ul
      className="grid h-full gap-0"
      style={{ gridTemplateRows: `repeat(${items.length}, minmax(3.25rem, 1fr))` }}
    >
      {items.map((item) => (
        <li key={item} className="flex items-center py-1">
          <span className="w-full rounded-lg border border-line bg-raised px-2.5 py-2 text-center text-[0.8125rem] leading-snug">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** What goes in, what the project does, what comes out. */
export function FlowDiagram({ flow }: { flow: ProjectFlow }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_1.5rem_minmax(0,1fr)_1.5rem_minmax(0,1fr)] sm:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)_3rem_minmax(0,1fr)]">
      <Column items={flow.inputs} />
      <Connector count={flow.inputs.length} direction="in" />
      <div className="flex items-center">
        <span className="w-full rounded-xl border border-copper bg-copper/12 px-1 py-4 text-center text-[0.8125rem] leading-snug sm:px-2 sm:text-sm font-semibold">
          {flow.core}
        </span>
      </div>
      <Connector count={flow.outputs.length} direction="out" />
      <Column items={flow.outputs} />
    </div>
  );
}
