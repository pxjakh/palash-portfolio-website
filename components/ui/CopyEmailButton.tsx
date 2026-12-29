"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { copyText } from "@/lib/hooks";
import { buttonPrimary } from "./button";

type State = "idle" | "copied" | "blocked";

const labels: Record<State, string> = {
  idle: "Copy email",
  copied: "Email copied",
  blocked: "Select the address to copy",
};

export function CopyEmailButton() {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2400);
    return () => clearTimeout(timer);
  }, [state]);

  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      className={`${buttonPrimary} min-w-44`}
      onClick={() => {
        void copyText(profile.email).then((ok) => setState(ok ? "copied" : "blocked"));
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          className="inline-flex items-center gap-2"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.14 }}
        >
          <Icon aria-hidden className="size-4" />
          <span aria-live="polite">{labels[state]}</span>
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
