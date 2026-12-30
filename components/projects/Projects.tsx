"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { CyberSmart } from "@/components/cybersmart/CyberSmart";
import { MarginNote } from "@/components/ui/MarginNote";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectFilters, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = (typeof projectFilters)[number];

const groups = [
  { kind: "hackathon", title: "Hackathons", note: "open one to see it run" },
  { kind: "concept", title: "Concepts", note: null },
] as const;

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.categories.includes(filter),
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-24 md:pt-32">
      <div className="shell">
        <SectionHeading id="projects-title" title="Projects" />
      </div>
      <CyberSmart />
      <div id="hackathons" className="shell pt-20 pb-24 md:pt-28 md:pb-32">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map((option) => {
            const selected = option === filter;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(option)}
                className={`relative min-h-11 cursor-pointer rounded-full border border-line px-4.5 text-[0.9375rem] transition-colors ${
                  selected ? "text-on-copper" : "text-muted hover:border-copper hover:text-ink"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="filter-active"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute -inset-px rounded-full bg-copper"
                  />
                )}
                <span className="relative font-medium">{option}</span>
              </button>
            );
          })}
        </div>
        {groups.map((group) => {
          const items = visible.filter((project) => project.kind === group.kind);
          if (items.length === 0) return null;
          // The first card always spans the row; the last does too if it would sit alone.
          const lastIsAlone = items.length % 2 === 0;
          return (
            <motion.div key={group.kind} layout="position" className="mt-10 md:mt-12">
              <div className="mb-6 flex flex-wrap items-end gap-x-8 gap-y-2">
                <h3 className="display text-3xl md:text-[2.5rem]">{group.title}</h3>
                {group.note && <MarginNote arrow="down">{group.note}</MarginNote>}
              </div>
              <motion.ul layout className="relative grid gap-4 md:grid-cols-2 md:gap-5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {items.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      wide={index === 0 || (lastIsAlone && index === items.length - 1)}
                    />
                  ))}
                </AnimatePresence>
              </motion.ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
