"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { TimelineGroup } from "./TimelineGroup";

const keyOf = (groupId: string, index: number) => `${groupId}-${index}`;
const allKeys = experience.flatMap((group) =>
  group.entries.map((_, index) => keyOf(group.id, index)),
);
const firstKeys = experience.map((group) => keyOf(group.id, 0));

export function Experience() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 65%", "end 65%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(firstKeys));
  const allOpen = open.size === allKeys.length;

  const toggle = (key: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="shell py-24 md:py-32"
    >
      <div className="flex flex-wrap items-start justify-between gap-x-8">
        <SectionHeading id="experience-title" title="Leadership, competitions & honors" />
        <button
          type="button"
          onClick={() => setOpen(new Set(allOpen ? [] : allKeys))}
          className="mb-10 min-h-11 cursor-pointer rounded-full border border-line px-5 text-[0.9375rem] text-muted transition-colors hover:border-copper hover:text-ink md:mt-3"
        >
          {allOpen ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div ref={trackRef} className="relative">
        <span
          aria-hidden
          className="absolute top-2 bottom-0 left-5 w-px bg-line md:left-[17.5rem]"
        />
        <motion.span
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-0 left-5 -ml-px w-[3px] origin-top rounded-full bg-copper md:left-[17.5rem]"
        />
        <ol className="space-y-14 md:space-y-20">
          {experience.map((group) => (
            <TimelineGroup
              key={group.id}
              group={group}
              isOpen={(index) => open.has(keyOf(group.id, index))}
              onToggle={(index) => toggle(keyOf(group.id, index))}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
