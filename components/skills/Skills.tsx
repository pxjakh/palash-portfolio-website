"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/components/layout/Providers";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";
import { Certifications } from "./Certifications";

const allSkills = skillGroups.flatMap((group) => group.skills);
const evidenceRow =
  "flex w-full cursor-pointer items-center justify-between gap-4 border-b border-line py-3 text-left text-lg transition-colors hover:text-copper-ink";

export function Skills() {
  const { openProject } = useSite();
  const [selected, setSelected] = useState("Python");
  const skill = allSkills.find((item) => item.name === selected);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="shell py-24 md:py-32"
    >
      <SectionHeading id="skills-title" title="Skills">
        Pick a skill to see where I’ve used it.
      </SectionHeading>
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-14">
        <Reveal className="space-y-8">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-semibold">{group.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {group.skills.map((item) => {
                  const active = item.name === selected;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelected(item.name)}
                      className={`relative min-h-11 cursor-pointer rounded-full border border-line px-5 text-lg transition-colors ${
                        active ? "text-on-copper" : "bg-glass hover:border-copper"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="skill-active"
                          transition={{ type: "spring", stiffness: 420, damping: 36 }}
                          className="absolute -inset-px rounded-full bg-copper"
                        />
                      )}
                      <span className="relative">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.06} className="sticky bottom-3 z-10 lg:top-28 lg:bottom-auto lg:self-start">
          <div className="glass-float min-h-56 rounded-[1.25rem] p-5 md:p-8 lg:min-h-72" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {skill && (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.16 }}
                >
                  <p className="text-sm text-muted">Where I’ve used</p>
                  <p className="mt-1 text-2xl font-semibold md:text-3xl tracking-tight">{skill.name}</p>
                  <ul className="mt-2 md:mt-5">
                    {skill.evidence.map((item) => (
                      <li key={item.label}>
                        {item.projectId ? (
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => item.projectId && openProject(item.projectId)}
                            className={evidenceRow}
                          >
                            {item.label}
                            <ArrowRight aria-hidden className="size-4 shrink-0" />
                          </button>
                        ) : (
                          <a href={item.href} className={evidenceRow}>
                            {item.label}
                            <ArrowRight aria-hidden className="size-4 shrink-0" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
      <Certifications />
    </section>
  );
}
