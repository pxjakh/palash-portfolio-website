"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FolderOpen,
  Search,
  SunMoon,
  type LucideIcon,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { profile, sections } from "@/data/profile";
import { cybersmart } from "@/data/cybersmart";
import { projects } from "@/data/projects";
import { featuredArticle } from "@/data/writing";
import { copyText, toggleTheme, useOverlay } from "@/lib/hooks";

interface Command {
  id: string;
  group: "Sections" | "Projects" | "Actions" | "Links";
  label: string;
  hint?: string;
  keywords?: string;
  icon: LucideIcon;
  /** Return true to keep the palette open. */
  run: () => boolean | void;
}

interface Props {
  onClose: () => void;
  onOpenProject: (id: string) => void;
}

export function CommandPalette({ onClose, onOpenProject }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [status, setStatus] = useState<{ id: string; ok: boolean } | null>(null);

  useOverlay(panelRef, onClose);

  const copyCommand = (id: string, label: string, text: string): Command => ({
    id,
    group: "Actions",
    label,
    hint: text.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    keywords: "copy link share",
    icon: Copy,
    run: () => {
      void copyText(text).then((ok) => setStatus({ id, ok }));
      return true;
    },
  });

  const commands: Command[] = [
    ...sections.map((section): Command => ({
      id: `section-${section.id}`,
      group: "Sections",
      label: section.label,
      keywords: "go jump section",
      icon: ArrowRight,
      run: () => {
        // Wait for the scroll lock to lift before moving the page.
        setTimeout(() => {
          document.getElementById(section.id)?.scrollIntoView();
          history.replaceState(null, "", `#${section.id}`);
        }, 260);
      },
    })),
    ...projects.map((project): Command => ({
      id: `project-${project.id}`,
      group: "Projects",
      label: project.title,
      hint: project.context,
      keywords: [...project.tags, ...project.categories, project.subtitle].join(" "),
      icon: FolderOpen,
      run: () => {
        onOpenProject(project.id);
        return true;
      },
    })),
    {
      id: "theme",
      group: "Actions",
      label: "Switch between dark and light",
      keywords: "theme mode toggle",
      icon: SunMoon,
      run: () => {
        toggleTheme();
        return true;
      },
    },
    copyCommand("copy-email", "Copy email address", profile.email),
    copyCommand("copy-github", "Copy GitHub link", profile.github.url),
    copyCommand("copy-linkedin", "Copy LinkedIn link", profile.linkedin.url),
    ...[
      { id: "github", label: "Open GitHub", url: profile.github.url },
      { id: "linkedin", label: "Open LinkedIn", url: profile.linkedin.url },
      { id: "cybersmart", label: "Open CyberSmart Youth", url: cybersmart.siteUrl },
      { id: "article", label: "Read the Ghost Compute article", url: featuredArticle.url },
      ...(profile.devpost
        ? [{ id: "devpost", label: "Open Devpost", url: profile.devpost.url }]
        : []),
    ].map((link): Command => ({
      id: link.id,
      group: "Links",
      label: link.label,
      icon: ExternalLink,
      run: () => {
        window.open(link.url, "_blank", "noopener,noreferrer");
      },
    })),
  ];

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = commands.filter((command) => {
    const text =
      `${command.group} ${command.label} ${command.hint ?? ""} ${command.keywords ?? ""}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0));

  const run = (command: Command | undefined) => {
    if (command && !command.run()) onClose();
  };

  const move = (index: number) => {
    setActive(index);
    listRef.current
      ?.querySelector(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "nearest", behavior: "auto" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      move((activeIndex + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      move((activeIndex - 1 + results.length) % results.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(results[activeIndex]);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        tabIndex={-1}
        className="glass-float w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl shadow-black/40"
        initial={{ y: -16, scale: 0.97 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: -8, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search aria-hidden className="size-5 shrink-0 text-muted" />
          <input
            data-autofocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={
              results[activeIndex] ? `cmd-${results[activeIndex].id}` : undefined
            }
            aria-label="Search projects, sections, and actions"
            placeholder="Search projects, sections, and actions"
            autoComplete="off"
            spellCheck={false}
            className="h-14 w-full bg-transparent text-ink outline-none placeholder:text-muted"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button
            type="button"
            onClick={onClose}
            className="tag cursor-pointer hover:text-ink"
            aria-label="Close command palette"
          >
            Esc
          </button>
        </div>
        <div
          ref={listRef}
          id="palette-list"
          role="listbox"
          aria-label="Results"
          className="max-h-[52vh] overflow-y-auto overscroll-contain p-2"
        >
          {results.map((command, index) => {
            const Icon = command.icon;
            const selected = index === activeIndex;
            const copied = status?.id === command.id;
            return (
              <div key={command.id} role="presentation">
                {results[index - 1]?.group !== command.group && (
                  <div
                    role="presentation"
                    className="px-3 pt-3 pb-1 text-sm font-medium text-muted"
                  >
                    {command.group}
                  </div>
                )}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={selected}
                  data-index={index}
                  onPointerMove={() => setActive(index)}
                  onClick={() => run(command)}
                  className="relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5"
                >
                  {selected && (
                    <motion.span
                      layoutId="palette-active"
                      transition={{ type: "spring", stiffness: 600, damping: 45 }}
                      className="absolute inset-0 rounded-xl border border-line bg-copper/15"
                    />
                  )}
                  {copied && status.ok ? (
                    <Check aria-hidden className="relative size-4 shrink-0 text-teal" />
                  ) : (
                    <Icon aria-hidden className="relative size-4 shrink-0 text-muted" />
                  )}
                  <span className="relative min-w-0 truncate">{command.label}</span>
                  <span className="relative ml-auto max-w-[45%] shrink-0 truncate text-sm text-muted">
                    {copied ? (status.ok ? "Copied" : "Copy blocked") : command.hint}
                  </span>
                </div>
              </div>
            );
          })}
          {results.length === 0 && (
            <p className="px-3 py-8 text-center text-muted">
              Nothing matches “{query}”. Try a project name or a section.
            </p>
          )}
        </div>
        <p className="sr-only" role="status">
          {status ? (status.ok ? "Copied to clipboard" : "Copying was blocked") : ""}
        </p>
      </motion.div>
    </motion.div>
  );
}
