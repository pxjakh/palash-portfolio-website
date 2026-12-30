"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { buttonGhost, buttonPrimary } from "@/components/ui/button";
import { playSound } from "@/lib/sound";
import { scamMessages } from "@/data/cybersmart";

/** A short round of the "Real or a trick?" game from CyberSmart Youth. */
export function ScamGame() {
  const [index, setIndex] = useState(0);
  const [guess, setGuess] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const message = scamMessages[index];
  if (!message) return null;

  const answered = guess !== null;
  const correct = guess === message.isTrick;
  const isLast = index === scamMessages.length - 1;

  const answer = (saidTrick: boolean) => {
    setGuess(saidTrick);
    playSound(saidTrick === message.isTrick ? "right" : "wrong");
    if (saidTrick === message.isTrick) setScore((value) => value + 1);
  };

  const next = () => {
    if (isLast) setScore(0);
    setIndex(isLast ? 0 : index + 1);
    setGuess(null);
  };

  return (
    <div className="rounded-[1.75rem] border border-line bg-bg p-5 md:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="text-xl font-semibold">Real or a trick?</h4>
        <p className="text-sm text-muted tabular-nums">
          {index + 1} of {scamMessages.length}
        </p>
      </div>
      <div className="mt-5 min-h-40">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 40, rotate: 1.5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            exit={{ opacity: 0, x: -40, rotate: -1.5 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <p className="text-sm text-muted">{message.from}</p>
            <p className="mt-2 rounded-2xl rounded-tl-sm border border-line bg-raised px-5 py-4 text-lg leading-snug">
              {message.text}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-4 min-h-28" aria-live="polite">
        {answered ? (
          <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <span className="font-semibold">
              {correct ? "Yes." : "Not quite."}{" "}
              {message.isTrick ? "This is a trick." : "This one looks fine."}
            </span>{" "}
            <span className="text-muted">{message.clue}</span>
            {isLast && (
              <span className="mt-2 block font-semibold">
                You got {score} of {scamMessages.length}.
              </span>
            )}
          </motion.p>
        ) : (
          <p className="text-muted">
            A practice message from the program. What would you do with it?
          </p>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {answered ? (
          <button type="button" onClick={next} className={buttonPrimary}>
            {isLast ? "Play again" : "Next message"}
          </button>
        ) : (
          <>
            <button type="button" data-silent onClick={() => answer(true)} className={buttonPrimary}>
              It’s a trick
            </button>
            <button type="button" data-silent onClick={() => answer(false)} className={buttonGhost}>
              Looks real
            </button>
          </>
        )}
      </div>
    </div>
  );
}
