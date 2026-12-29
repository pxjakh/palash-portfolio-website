"use client";

import { motion } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { trackSpotlight } from "./spotlight";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  spotlight?: boolean;
}

export function Reveal({ children, className = "", delay = 0, spotlight = false }: Props) {
  return (
    <motion.div
      data-reveal
      className={spotlight ? `spotlight ${className}` : className}
      onPointerMove={
        spotlight
          ? (event: PointerEvent<HTMLDivElement>) => trackSpotlight(event)
          : undefined
      }
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ type: "spring", stiffness: 110, damping: 20, delay }}
    >
      {children}
    </motion.div>
  );
}
