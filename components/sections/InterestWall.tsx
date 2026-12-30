"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Bike,
  BookOpen,
  Bot,
  CandlestickChart,
  Gamepad2,
  Mountain,
  Waves,
} from "lucide-react";
import {
  useRef,
  type ComponentType,
  type CSSProperties,
  type PointerEvent,
} from "react";
import {
  BasketballIcon,
  PickleballIcon,
  SoccerIcon,
  TennisIcon,
} from "@/components/ui/BallIcons";
import { playSound } from "@/lib/sound";
import { interests } from "@/data/interests";
import type { Interest, InterestIcon } from "@/data/types";

const icons: Record<InterestIcon, ComponentType<{ className?: string }>> = {
  markets: CandlestickChart,
  robotics: Bot,
  soccer: SoccerIcon,
  basketball: BasketballIcon,
  tennis: TennisIcon,
  pickleball: PickleballIcon,
  biking: Bike,
  swimming: Waves,
  hiking: Mountain,
  games: Gamepad2,
  literature: BookOpen,
};

const sizes: Record<Interest["size"], string> = {
  lg: "gap-3 px-6 py-4 text-xl md:px-9 md:py-6 md:text-3xl",
  md: "gap-2.5 px-5 py-3.5 text-lg md:px-7 md:py-5 md:text-2xl",
  sm: "gap-2.5 px-5 py-3 text-base md:px-6 md:py-4 md:text-xl",
};

const REACH = 150;
const FAR = -9999;

function Pill({
  interest,
  index,
  pointerX,
  pointerY,
}: {
  interest: Interest;
  index: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const push = (axis: "x" | "y") => () => {
    const px = pointerX.get();
    const py = pointerY.get();
    if (px === FAR || !ref.current) return 0;
    const box = ref.current.getBoundingClientRect();
    const dx = box.left + box.width / 2 - px;
    const dy = box.top + box.height / 2 - py;
    const distance = Math.hypot(dx, dy) || 1;
    const force = Math.max(0, 1 - distance / REACH) * 26;
    return ((axis === "x" ? dx : dy) / distance) * force;
  };
  const spring = { stiffness: 140, damping: 13 };
  const x = useSpring(useTransform(push("x")), spring);
  const y = useSpring(useTransform(push("y")), spring);
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  const returning = useRef(false);
  // The pill springs home after a throw. It has landed once it is back over its spot.
  const checkLanding = () => {
    if (!returning.current || Math.hypot(dragX.get(), dragY.get()) > 6) return;
    returning.current = false;
    playSound("land");
  };
  useMotionValueEvent(dragX, "change", checkLanding);
  useMotionValueEvent(dragY, "change", checkLanding);
  const Icon = icons[interest.icon];
  const bob: CSSProperties & Record<"--bob", string> = {
    "--bob": `${4.5 + (index % 4) * 0.9}s`,
    animationDelay: `${index * -1.3}s`,
  };

  return (
    <li ref={ref}>
      <motion.div style={{ x, y }}>
        <div className="bob" style={bob}>
          <motion.div
            drag
            style={{ x: dragX, y: dragY }}
            onDragStart={() => {
              returning.current = false;
              playSound("lift");
            }}
            onDragEnd={() => {
              returning.current = true;
            }}
            dragSnapToOrigin
            dragElastic={0.6}
            dragTransition={{ bounceStiffness: 180, bounceDamping: 11 }}
            whileHover={{ scale: 1.05 }}
            whileDrag={{ scale: 1.1, zIndex: 20 }}
            className={`relative flex cursor-grab touch-pan-y items-center rounded-full border border-line bg-raised font-medium transition-colors select-none hover:border-copper hover:text-copper-ink active:cursor-grabbing ${sizes[interest.size]}`}
          >
            <Icon className="size-[1.1em] text-copper-ink" />
            {interest.label}
          </motion.div>
        </div>
      </motion.div>
    </li>
  );
}

export function InterestWall() {
  const pointerX = useMotionValue(FAR);
  const pointerY = useMotionValue(FAR);

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.buttons !== 0) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
  };

  return (
    <ul
      className="flex flex-wrap justify-center gap-3 md:gap-5"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        pointerX.set(FAR);
        pointerY.set(FAR);
      }}
    >
      {interests.map((interest, index) => (
        <Pill
          key={interest.label}
          interest={interest}
          index={index}
          pointerX={pointerX}
          pointerY={pointerY}
        />
      ))}
    </ul>
  );
}
