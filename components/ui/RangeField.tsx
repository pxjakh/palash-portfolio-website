"use client";

import { useId, type CSSProperties } from "react";

interface Props {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (value: number) => string;
  onChange: (value: number) => void;
}

export function RangeField({ label, value, min, max, step = 1, format, onChange }: Props) {
  const id = useId();
  const style: CSSProperties & Record<"--fill", string> = {
    "--fill": `${((value - min) / (max - min)) * 100}%`,
  };
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <label htmlFor={id} className="text-muted">
          {label}
        </label>
        <output htmlFor={id} className="font-semibold tabular-nums">
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        className="range"
        style={style}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}
