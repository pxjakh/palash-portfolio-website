"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useSite } from "@/components/layout/Providers";
import { BrowserBar } from "@/components/ui/BrowserBar";
import { trackSpotlight } from "@/components/ui/spotlight";
import type { Project } from "@/data/types";
import { projectMeta } from "@/lib/project-meta";
import { FlowDiagram } from "./FlowDiagram";
import { projectLinks } from "./project-links";

export function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const { openProject } = useSite();
  const links = projectLinks(project);
  return (
    <motion.li
      layout
      className={wide ? "md:col-span-2" : ""}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      <article
        onPointerMove={trackSpotlight}
        className={`glass spotlight group relative grid h-full gap-7 p-5 md:p-7 ${
          project.preview && !wide ? "grid-rows-[auto_1fr]" : ""
        } ${wide ? "lg:grid-cols-[1fr_1.1fr] lg:items-center" : ""}`}
      >
        {project.preview && project.liveUrl && (
          <div
            className={`overflow-hidden rounded-xl border border-line ${wide ? "lg:order-last" : ""}`}
          >
            <BrowserBar url={project.liveUrl} />
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={project.preview.image}
                alt={project.preview.alt}
                fill
                sizes={wide ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </div>
        )}
        <div className="flex h-full flex-col">
          <p className="text-sm text-muted">{projectMeta(project)}</p>
          <h4
            className={`mt-3 font-semibold tracking-tight text-balance ${
              wide ? "text-3xl md:text-5xl" : "text-2xl md:text-[1.75rem]"
            } leading-[1.12]`}
          >
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => openProject(project.id)}
              className="cursor-pointer text-left after:absolute after:inset-0 after:z-10 after:rounded-[1.25rem]"
            >
              {project.title}
            </button>
          </h4>
          {project.subtitle && <p className="mt-1 text-lg text-copper-ink">{project.subtitle}</p>}
          <p className="mt-4 max-w-prose text-muted">{project.summary}</p>
          <div className="mt-auto flex items-end justify-between gap-4 pt-7">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tags">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
            <span
              aria-hidden
              className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition duration-300 group-hover:rotate-45 group-hover:border-copper group-hover:bg-copper group-hover:text-on-copper"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
          {links.length > 0 && (
            <ul
              aria-label={`${project.title} links`}
              className="mt-6 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-4"
            >
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title}: ${link.label}`}
                    className="relative z-20 inline-flex min-h-11 items-center gap-1.5 font-medium text-copper-ink underline-offset-4 hover:underline"
                  >
                    {link.icon}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        {wide && !project.preview && (
          <div className="hidden lg:block">
            <FlowDiagram flow={project.flow} />
          </div>
        )}
      </article>
    </motion.li>
  );
}
