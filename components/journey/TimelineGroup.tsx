"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Handshake,
  LineChart,
  Mic,
  Plus,
  Tent,
  Trophy,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { trackSpotlight } from "@/components/ui/spotlight";
import type { ExperienceEntry, ExperienceGroup, ExperienceIcon } from "@/data/types";

const icons: Record<ExperienceIcon, LucideIcon> = {
  economics: LineChart,
  fbla: Trophy,
  debate: Mic,
  scouts: Tent,
  volunteering: Handshake,
  clubs: UsersRound,
};

function EntryCard({
  id,
  entry,
  open,
  onToggle,
}: {
  id: string;
  entry: ExperienceEntry;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="focus-item glass spotlight" onPointerMove={trackSpotlight}>
      <h5>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center gap-4 rounded-[1.25rem] px-5 py-4 text-left"
        >
          <span className="min-w-0 grow sm:flex sm:items-baseline sm:justify-between sm:gap-6">
            <span className="block text-lg leading-snug font-semibold">{entry.title}</span>
            {entry.meta && (
              <span className="block shrink-0 text-sm text-muted">{entry.meta}</span>
            )}
          </span>
          <Plus
            aria-hidden
            className={`size-5 shrink-0 text-copper-ink transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          />
        </button>
      </h5>
      <div id={id} className="collapse-panel" data-open={open}>
        <div>
          <div className="px-5 pb-5">
            <p className="text-muted">{entry.detail}</p>
            {entry.points && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {entry.points.map((point) => (
                  <li key={point} className="tag text-ink">
                    {point}
                  </li>
                ))}
              </ul>
            )}
            {entry.link && (
              <a
                href={entry.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-8 items-center gap-1 font-medium text-copper-ink underline decoration-1 underline-offset-4 hover:decoration-2"
              >
                {entry.link.label}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TimelineGroup({
  group,
  isOpen,
  onToggle,
}: {
  group: ExperienceGroup;
  isOpen: (index: number) => boolean;
  onToggle: (index: number) => void;
}) {
  const Icon = icons[group.icon];
  return (
    <li className="relative grid gap-5 pl-14 md:grid-cols-[14.5rem_minmax(0,1fr)] md:gap-24 md:pl-0">
      <motion.span
        aria-hidden
        className="absolute top-0 left-0 z-10 grid size-10 place-items-center rounded-full border border-copper bg-bg text-copper-ink md:left-[16.25rem]"
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -35% 0px" }}
        transition={{ type: "spring", stiffness: 320, damping: 17 }}
      >
        <Icon className="size-5" strokeWidth={1.75} />
      </motion.span>
      <Reveal className="md:sticky md:top-28 md:self-start md:text-right">
        <h4 className="pt-1 text-2xl leading-tight font-semibold tracking-tight">
          {group.title}
        </h4>
        <p className="mt-2 text-muted">{group.summary}</p>
      </Reveal>
      <div className="space-y-3">
        {group.entries.map((entry, index) => (
          <Reveal key={entry.title} delay={index * 0.05}>
            <EntryCard
              id={`${group.id}-${index}-panel`}
              entry={entry}
              open={isOpen(index)}
              onToggle={() => onToggle(index)}
            />
          </Reveal>
        ))}
      </div>
    </li>
  );
}
