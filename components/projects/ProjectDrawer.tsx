"use client";

import { motion, type Variants } from "framer-motion";
import { ExternalLink, Play, X } from "lucide-react";
import { useRef } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonGhost, buttonPrimary } from "@/components/ui/button";
import { profile } from "@/data/profile";
import type { Project } from "@/data/types";
import { useOverlay } from "@/lib/hooks";
import { projectMeta } from "@/lib/project-meta";
import { FlowDiagram } from "./FlowDiagram";

const list: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200, damping: 24 } },
};

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((text) => (
        <li key={text} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-copper" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  useOverlay(panelRef, onClose);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex justify-end bg-black/55"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        tabIndex={-1}
        className="h-full w-full max-w-2xl overflow-y-auto overscroll-contain border-l border-line bg-bg outline-none"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 34 }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-bg px-6 py-3 md:px-10">
          <p className="text-sm text-muted">
            {projectMeta(project)}
          </p>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            aria-label="Close project details"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:border-copper hover:text-copper-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <motion.div
          className="space-y-9 px-6 py-9 md:px-10"
          variants={list}
          initial="hidden"
          animate="shown"
        >
          <motion.div variants={item}>
            <h2 id="drawer-title" className="display text-3xl md:text-5xl">
              {project.title}
            </h2>
            {project.subtitle && (
              <p className="mt-2 text-xl text-copper-ink">{project.subtitle}</p>
            )}
            <p className="mt-4 text-lg text-muted">{project.summary}</p>
          </motion.div>
          <motion.div variants={item} className="glass p-4 md:p-6">
            <FlowDiagram flow={project.flow} />
          </motion.div>
          <motion.section variants={item}>
            <h3 className="text-xl font-semibold">Architecture</h3>
            <BulletList items={project.architecture} />
          </motion.section>
          <motion.section variants={item}>
            <h3 className="text-xl font-semibold">Outcomes</h3>
            <BulletList items={project.outcomes} />
          </motion.section>
          <motion.section variants={item}>
            <h3 className="text-xl font-semibold">Stack and themes</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          </motion.section>
          <motion.div variants={item} className="flex flex-wrap gap-3 pb-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonPrimary}
              >
                Open live site
                <ExternalLink aria-hidden className="size-4" />
              </a>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonGhost}
              >
                <Play aria-hidden className="size-4" />
                Watch demo
              </a>
            )}
            {project.devpostUrl && (
              <a
                href={project.devpostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonGhost}
              >
                Devpost
                <ExternalLink aria-hidden className="size-4" />
              </a>
            )}
            <a
              href={project.repoUrl ?? profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonGhost}
            >
              <GitHubIcon className="size-4" />
              {project.repoUrl ? "View code" : "pxjakh on GitHub"}
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
