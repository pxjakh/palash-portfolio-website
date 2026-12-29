"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { RangeField } from "@/components/ui/RangeField";

const MAX = 30;
const spring = { type: "spring", stiffness: 260, damping: 30 } as const;

function Bar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="grid grid-cols-[3.5rem_minmax(0,1fr)_3rem] items-center gap-3">
      <span className="text-sm text-muted">{label}</span>
      <motion.span
        className="h-5 origin-left rounded-r"
        style={{ background: color }}
        initial={false}
        animate={{ scaleX: value / MAX }}
        transition={spring}
      />
      <span className="text-right font-semibold tabular-nums">{value}%</span>
    </div>
  );
}

export function SpreadExplorer() {
  const [roic, setRoic] = useState(18);
  const [wacc, setWacc] = useState(8);
  const spread = roic - wacc;

  return (
    <div>
      <div className="space-y-3" aria-hidden>
        <Bar label="ROIC" value={roic} color="var(--teal)" />
        <Bar label="WACC" value={wacc} color="var(--copper)" />
      </div>
      <p className="mt-5 min-h-[3em] text-lg leading-snug font-medium" aria-live="polite">
        {spread > 0 && `A ${spread}-point spread: each $100 invested creates $${spread} of value a year.`}
        {spread === 0 && "No spread: the company earns exactly its cost of capital."}
        {spread < 0 &&
          `A ${spread}-point spread: each $100 invested destroys $${Math.abs(spread)} of value a year.`}
      </p>
      <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        <RangeField
          label="Return on invested capital"
          value={roic}
          min={0}
          max={MAX}
          format={(value) => `${value}%`}
          onChange={setRoic}
        />
        <RangeField
          label="Weighted average cost of capital"
          value={wacc}
          min={2}
          max={20}
          format={(value) => `${value}%`}
          onChange={setWacc}
        />
      </div>
      <p className="mt-3 text-sm text-muted">
        Example values, not figures for any company.
      </p>
    </div>
  );
}
