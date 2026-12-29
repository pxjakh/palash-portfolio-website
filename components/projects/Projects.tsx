"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectFilters, projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

type Filter = (typeof projectFilters)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.categories.includes(filter),
  );
  // The first card always spans the row; the last one does too if it would sit alone.
  const lastIsAlone = visible.length % 2 === 0;

  return (
    <section id="projects" aria-labelledby="projects-title" className="shell py-24 md:py-32">
      <SectionHeading id="projects-title" title="Projects & hackathons">
        Open any card to see how it fits together.
      </SectionHeading>
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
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
      <motion.ul layout className="relative grid gap-4 md:grid-cols-2 md:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              wide={index === 0 || (lastIsAlone && index === visible.length - 1)}
            />
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  );
}
