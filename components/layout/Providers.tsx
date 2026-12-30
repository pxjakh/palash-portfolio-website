"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { playSound } from "@/lib/sound";
import { projects } from "@/data/projects";
import { CommandPalette } from "./CommandPalette";
import { ProjectDrawer } from "@/components/projects/ProjectDrawer";

interface SiteActions {
  openPalette: () => void;
  openProject: (id: string) => void;
}

const SiteContext = createContext<SiteActions | null>(null);

export function useSite(): SiteActions {
  const value = useContext(SiteContext);
  if (!value) throw new Error("useSite must be used inside Providers");
  return value;
}

type Overlay = { kind: "palette" } | { kind: "project"; id: string } | null;

export function Providers({ children }: { children: ReactNode }) {
  const [overlay, setOverlay] = useState<Overlay>(null);

  const close = useCallback(() => setOverlay(null), []);
  const actions = useMemo<SiteActions>(
    () => ({
      openPalette: () => setOverlay({ kind: "palette" }),
      openProject: (id) => setOverlay({ kind: "project", id }),
    }),
    [],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOverlay((current) =>
          current?.kind === "palette" ? null : { kind: "palette" },
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const control = target?.closest("a, button");
      if (control && !control.closest("[data-silent]")) playSound("tick");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const project =
    overlay?.kind === "project"
      ? projects.find((item) => item.id === overlay.id)
      : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <SiteContext.Provider value={actions}>
        {children}
        <AnimatePresence mode="wait">
          {overlay?.kind === "palette" && (
            <CommandPalette
              key="palette"
              onClose={close}
              onOpenProject={actions.openProject}
            />
          )}
          {project && (
            <ProjectDrawer key={project.id} project={project} onClose={close} />
          )}
        </AnimatePresence>
      </SiteContext.Provider>
    </MotionConfig>
  );
}
