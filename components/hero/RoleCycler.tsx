"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { usePrefersReducedMotion } from "@/lib/hooks";

export function RoleCycler() {
  const [index, setIndex] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(
      () => setIndex((value) => (value + 1) % profile.roles.length),
      2600,
    );
    return () => clearInterval(timer);
  }, [reduced]);

  if (reduced) {
    return (
      <p className="mt-6 text-xl font-medium text-copper-ink md:text-2xl">
        {profile.roles.join(", ")}
      </p>
    );
  }

  return (
    <div className="relative mt-6 h-[1.4em] overflow-hidden text-2xl leading-[1.4] font-medium text-copper-ink md:text-4xl">
      <p className="sr-only">{profile.roles.join(", ")}</p>
      <div aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={profile.roles[index]}
            className="block w-max"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            exit={{ y: "-105%" }}
            transition={{ type: "spring", stiffness: 130, damping: 19 }}
          >
            {profile.roles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
