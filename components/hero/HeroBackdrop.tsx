"use client";

import { useInView, type MotionValue } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { MarginNote } from "@/components/ui/MarginNote";
import { useTheme } from "@/lib/hooks";
import { surfaceLines } from "@/lib/surface";

const SurfaceScene = dynamic(() => import("./SurfaceScene"), { ssr: false });

const lines = surfaceLines(1440, 900);

let cached: boolean | undefined;

/** True only on devices that can hold a smooth frame rate. */
function canRunWebGL(): boolean {
  if (cached !== undefined) return cached;
  const roomy = matchMedia(
    "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  ).matches;
  cached = false;
  if (roomy && navigator.hardwareConcurrency >= 4) {
    const context = document
      .createElement("canvas")
      .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    cached = context !== null;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return cached;
}

const never = () => () => {};

export function HeroBackdrop({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const theme = useTheme();
  const capable = useSyncExternalStore(never, canRunWebGL, () => false);
  const [ready, setReady] = useState(false);
  const [tooSlow, setTooSlow] = useState(false);
  const live = capable && !tooSlow;

  return (
    <>
      {live && ready && (
        <MarginNote
          arrow="left"
          className="note-in absolute top-[38%] right-[max(4vw,2rem)] hidden xl:flex"
        >
          this follows your cursor
        </MarginNote>
      )}
      <div
        ref={ref}
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_45%,rgb(0_0_0/0.28)_78%,transparent)]"
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMin slice"
          className={`absolute inset-0 size-full transition-opacity duration-700 ${
            live && ready ? "opacity-0" : "opacity-100"
          }`}
        >
          {lines.map((line) => (
            <path
              key={line.d}
              d={line.d}
              fill="none"
              stroke={line.warm ? "var(--copper)" : "var(--teal)"}
              strokeOpacity={line.opacity}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        {live && (
          <div
            className={`absolute inset-0 transition-opacity duration-700 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          >
            <SurfaceScene
              theme={theme}
              active={inView}
              progress={progress}
              onReady={() => setReady(true)}
              onTooSlow={() => setTooSlow(true)}
            />
          </div>
        )}
      </div>
    </>
  );
}
