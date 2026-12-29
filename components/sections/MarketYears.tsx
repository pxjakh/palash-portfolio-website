"use client";

import { motion } from "framer-motion";

const grades = ["5th", "6th", "7th", "8th", "9th", "10th"];

/** School years spent tracking the market, 5th grade to now. */
export function MarketYears() {
  return (
    <div>
      <p className="mb-4 text-sm text-muted">Tracking the stock market, by grade</p>
      <div className="relative">
        <span aria-hidden className="absolute inset-x-1.5 top-1.5 h-px bg-line" />
        <motion.span
          aria-hidden
          className="absolute inset-x-1.5 top-1.5 h-0.5 -translate-y-px origin-left bg-copper"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
        />
        <ol className="relative flex justify-between">
          {grades.map((grade, index) => (
            <li
              key={grade}
              className="flex w-3 flex-col items-center gap-2 text-sm whitespace-nowrap"
            >
              <motion.span
                aria-hidden
                className="size-3 rounded-full border-2 border-copper bg-bg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 16,
                  delay: 0.3 + index * 0.14,
                }}
              />
              {grade}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
