"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  FUTURES_PRICE,
  clearing,
  hedgeCurve,
  hedgedCost,
  supplyCurve,
  type HedgePoint,
  type SupplyPoint,
} from "@/lib/compute-market";

export type ComputeView =
  | { mode: "supply"; idle: number }
  | { mode: "hedge"; ratio: number; spot: number };

const axisText = { fill: "var(--muted)", fontSize: 12 };

interface TipRow {
  dataKey?: unknown;
  name?: unknown;
  value?: unknown;
  color?: string;
}

function ChartTooltip({
  active,
  label,
  payload,
  heading,
}: {
  active?: boolean;
  label?: unknown;
  payload?: readonly TipRow[];
  heading: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-raised px-3.5 py-2.5 text-sm shadow-lg shadow-black/20">
      <p className="text-muted">
        {heading} {String(label)}
      </p>
      {payload.map((row) => (
        <p key={String(row.dataKey)} className="flex items-center gap-2">
          <span aria-hidden className="h-0.5 w-3.5" style={{ background: row.color }} />
          <span className="font-semibold tabular-nums">
            {typeof row.value === "number" ? row.value.toFixed(0) : ""}
          </span>
          <span className="text-muted">{String(row.name)}</span>
        </p>
      ))}
    </div>
  );
}

export default function ComputeChart({ view }: { view: ComputeView }) {
  const isSupply = view.mode === "supply";
  const data: (SupplyPoint | HedgePoint)[] = isSupply
    ? supplyCurve(view.idle)
    : hedgeCurve(view.ratio);
  const point = isSupply
    ? clearing(view.idle)
    : { quantity: view.spot, price: hedgedCost(view.spot, view.ratio) };

  return (
    <ResponsiveContainer
      width="100%"
      height="100%"
      initialDimension={{ width: 560, height: 300 }}
    >
      <LineChart
        key={view.mode}
        data={data}
        margin={{ top: 16, right: 12, bottom: 22, left: 0 }}
        accessibilityLayer
      >
        <CartesianGrid stroke="var(--line)" vertical={false} />
        <XAxis
          dataKey={isSupply ? "quantity" : "spot"}
          type="number"
          domain={isSupply ? [0, 100] : [40, 160]}
          ticks={isSupply ? [0, 25, 50, 75, 100] : [40, 70, 100, 130, 160]}
          tick={axisText}
          tickLine={false}
          axisLine={{ stroke: "var(--line)" }}
          label={{
            value: isSupply ? "GPU capacity traded" : "Spot price at delivery",
            position: "insideBottom",
            offset: -14,
            ...axisText,
          }}
        />
        <YAxis
          width={38}
          domain={isSupply ? [0, 200] : [40, 160]}
          ticks={isSupply ? [0, 50, 100, 150, 200] : [40, 70, 100, 130, 160]}
          tick={axisText}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ stroke: "var(--muted)", strokeWidth: 1 }}
          content={({ active, label, payload }) => (
            <ChartTooltip
              active={active}
              label={label}
              payload={payload}
              heading={isSupply ? "At capacity" : "If spot lands at"}
            />
          )}
        />
        {isSupply ? (
          <>
            <Line
              dataKey="supply"
              name="Supply without idle GPUs"
              stroke="var(--muted)"
              strokeOpacity={0.55}
              strokeWidth={2}
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
            <Line
              dataKey="demand"
              name="Demand"
              stroke="var(--teal)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              dataKey="supplyWithIdle"
              name="Supply with idle GPUs"
              stroke="var(--copper)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </>
        ) : (
          <>
            <ReferenceLine
              y={FUTURES_PRICE}
              stroke="var(--muted)"
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{
                value: `Futures price ${FUTURES_PRICE}`,
                position: "insideTopLeft",
                ...axisText,
              }}
            />
            <Line
              dataKey="unhedged"
              name="No hedge"
              stroke="var(--teal)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
            <Line
              dataKey="hedged"
              name="With hedge"
              stroke="var(--copper)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </>
        )}
        <ReferenceDot
          x={point.quantity}
          y={point.price}
          r={6}
          fill="var(--copper)"
          stroke="var(--bg)"
          strokeWidth={2}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
