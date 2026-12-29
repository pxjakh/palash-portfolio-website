"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { useState } from "react";
import { RangeField } from "@/components/ui/RangeField";
import { FUTURES_PRICE, clearing, hedgedCost } from "@/lib/compute-market";

const ComputeChart = dynamic(() => import("./ComputeChart"), { ssr: false });

type Mode = "supply" | "hedge";

const modes: { id: Mode; label: string }[] = [
  { id: "supply", label: "Supply & demand" },
  { id: "hedge", label: "Hedging" },
];

const legends: Record<Mode, { label: string; color: string; faded?: boolean }[]> = {
  supply: [
    { label: "Demand", color: "var(--teal)" },
    { label: "Supply with idle GPUs", color: "var(--copper)" },
    { label: "Supply without them", color: "var(--muted)", faded: true },
  ],
  hedge: [
    { label: "No hedge", color: "var(--teal)" },
    { label: "With hedge", color: "var(--copper)" },
  ],
};

export function GhostComputeWidget() {
  const [mode, setMode] = useState<Mode>("supply");
  const [idle, setIdle] = useState(20);
  const [ratio, setRatio] = useState(75);
  const [spot, setSpot] = useState(140);

  const base = clearing(0);
  const market = clearing(idle);
  const cost = hedgedCost(spot, ratio / 100);
  const saved = spot - cost;

  const takeaway =
    mode === "supply"
      ? idle === 0
        ? "With no idle GPUs listed, the market clears at 100."
        : `Listing ${idle} units of idle capacity moves the clearing price from ${base.price.toFixed(0)} to ${market.price.toFixed(0)}, and ${(market.quantity - base.quantity).toFixed(0)} more units trade.`
      : Math.abs(saved) < 0.5
        ? `The buyer pays ${cost.toFixed(0)}, the same as without a hedge.`
        : saved > 0
          ? `Spot rose to ${spot}, but the hedged buyer pays ${cost.toFixed(0)}. The futures gain covers ${saved.toFixed(0)} points.`
          : `Spot is ${spot}, but the hedged buyer pays ${cost.toFixed(0)}. Certainty cost ${Math.abs(saved).toFixed(0)} points of savings.`;

  const rows: [string, string][] =
    mode === "supply"
      ? [0, 10, 20, 30, 40].map((value) => [
          `${value} idle units`,
          clearing(value).price.toFixed(0),
        ])
      : [40, 70, 100, 130, 160].map((value) => [
          `Spot ${value}`,
          hedgedCost(value, ratio / 100).toFixed(0),
        ]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label="Chart view" className="flex rounded-full border border-line p-1">
          {modes.map((option) => {
            const selected = option.id === mode;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setMode(option.id)}
                className={`relative min-h-10 cursor-pointer rounded-full px-4 text-[0.9375rem] font-medium transition-colors ${
                  selected ? "text-bg" : "text-muted hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="chart-mode"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative">{option.label}</span>
              </button>
            );
          })}
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {legends[mode].map((item) => (
            <li key={item.label} className="flex items-center gap-2">
              <span
                aria-hidden
                className={`h-0.5 w-4 rounded ${item.faded ? "opacity-55" : ""}`}
                style={{ background: item.color }}
              />
              {item.label}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 text-sm text-muted">Price index, where 100 is today’s price</p>
      <div className="mt-1 h-72 md:h-80">
        <ComputeChart
          view={
            mode === "supply"
              ? { mode, idle }
              : { mode, ratio: ratio / 100, spot }
          }
        />
      </div>

      <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {mode === "supply" ? (
          <div className="sm:col-span-2">
            <RangeField
              label="Idle GPU capacity listed for trade"
              value={idle}
              min={0}
              max={40}
              format={(value) => `${value} units`}
              onChange={setIdle}
            />
          </div>
        ) : (
          <>
            <RangeField
              label="Share of usage hedged"
              value={ratio}
              min={0}
              max={100}
              step={5}
              format={(value) => `${value}%`}
              onChange={setRatio}
            />
            <RangeField
              label="Spot price at delivery"
              value={spot}
              min={40}
              max={160}
              step={5}
              format={(value) => `${value}`}
              onChange={setSpot}
            />
          </>
        )}
      </div>

      <p className="mt-4 min-h-[3.2em] text-lg leading-snug font-medium" aria-live="polite">
        {takeaway}
      </p>

      <details className="mt-3 text-sm">
        <summary className="w-fit cursor-pointer py-1 text-muted hover:text-ink">
          View as table
        </summary>
        <table className="mt-2 w-full max-w-sm tabular-nums">
          <thead>
            <tr className="border-b border-line text-left">
              <th scope="col" className="py-1.5 font-semibold">
                {mode === "supply" ? "Capacity listed" : "Spot at delivery"}
              </th>
              <th scope="col" className="py-1.5 text-right font-semibold">
                {mode === "supply" ? "Clearing price" : `Cost, ${ratio}% hedged`}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-line">
                <th scope="row" className="py-1.5 text-left font-normal text-muted">
                  {label}
                </th>
                <td className="py-1.5 text-right">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
      <p className="mt-4 text-sm text-muted">
        Simplified teaching model with made-up numbers and a futures price of{" "}
        {FUTURES_PRICE}. Not market data or financial advice.
      </p>
    </div>
  );
}
