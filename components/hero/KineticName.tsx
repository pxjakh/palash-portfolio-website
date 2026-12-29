"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, type CSSProperties } from "react";
import { profile } from "@/data/profile";

const REST = { width: 114, weight: 660 };
const RADIUS = 260;
const FAR = -9999;

function Letter({
  char,
  index,
  pointerX,
  pointerY,
}: {
  char: string;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const pull = useTransform(() => {
    const px = pointerX.get();
    const py = pointerY.get();
    if (px === FAR || !ref.current) return 0;
    const box = ref.current.getBoundingClientRect();
    const distance = Math.hypot(
      px - box.left - box.width / 2,
      py - box.top - box.height / 2,
    );
    return Math.max(0, 1 - distance / RADIUS);
  });
  const amount = useSpring(pull, { stiffness: 170, damping: 20 });
  const width = useTransform(amount, [0, 1], [REST.width, 125]);
  const weight = useTransform(amount, [0, 1], [REST.weight, 860]);
  const fontVariationSettings = useMotionTemplate`"wdth" ${width}, "wght" ${weight}`;
  const order: CSSProperties & Record<"--i", number> = { "--i": index };

  return (
    <motion.span
      ref={ref}
      className="kinetic-letter"
      style={{ ...order, fontVariationSettings }}
    >
      {char}
    </motion.span>
  );
}

/** The name in a variable font: letters widen as the cursor gets close. */
export function KineticName() {
  const pointerX = useMotionValue(FAR);
  const pointerY = useMotionValue(FAR);

  useEffect(() => {
    const active = matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!active.matches) return;
    const onMove = (event: globalThis.PointerEvent) => {
      if (window.scrollY > window.innerHeight) return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointerX, pointerY]);

  const words = [profile.firstName, profile.lastName];
  return (
    <h1 className="text-[clamp(3.9rem,13vw,10.75rem)] leading-[0.92] tracking-[-0.035em]">
      <span className="sr-only">{profile.name}</span>
      {words.map((word, wordIndex) => (
        <span key={word} aria-hidden className="block whitespace-nowrap">
          {[...word].map((char, index) => (
            <Letter
              key={`${char}-${index}`}
              char={char}
              index={wordIndex * profile.firstName.length + index}
              pointerX={pointerX}
              pointerY={pointerY}
            />
          ))}
        </span>
      ))}
    </h1>
  );
}
