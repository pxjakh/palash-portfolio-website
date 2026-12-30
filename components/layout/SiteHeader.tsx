"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { profile, sections as allSections } from "@/data/profile";
import type { SectionId } from "@/data/types";
import { toggleTheme, useModifierKey, useTheme } from "@/lib/hooks";
import { SoundToggle } from "./SoundToggle";
import { useSite } from "./Providers";

const sections = allSections.filter((section) => !section.nested);

const iconButton =
  "grid size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-glass hover:text-ink";

export function SiteHeader() {
  const { openPalette } = useSite();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  const [current, setCurrent] = useState<SectionId>("top");
  const theme = useTheme();
  const shortcut = useModifierKey();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const match = sections.find((section) => section.id === entry.target.id);
          if (entry.isIntersecting && match) setCurrent(match.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left bg-copper"
        style={{ scaleX }}
      />
      <header className="fixed inset-x-0 top-3 z-30 px-3">
        <div className="glass-float mx-auto flex h-14 max-w-5xl items-center gap-2 rounded-full pr-1.5 pl-5">
          <a href="#top" className="mr-auto font-semibold tracking-tight">
            {profile.name}
          </a>
          <nav aria-label="Sections" className="hidden lg:block">
            <ul className="flex">
              {sections.slice(1).map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={current === section.id ? "location" : undefined}
                    className={`relative block rounded-full px-3.5 py-2 text-[0.9375rem] transition-colors hover:text-ink ${
                      current === section.id ? "text-ink" : "text-muted"
                    }`}
                  >
                    {current === section.id && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-full border border-line bg-glass"
                      />
                    )}
                    <span className="relative">{section.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={openPalette}
            aria-label="Open command palette"
            className="ml-2 hidden h-10 cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 text-sm text-muted transition-colors hover:border-copper hover:text-ink lg:flex"
          >
            <Search aria-hidden className="size-4" />
            <kbd className="font-sans whitespace-nowrap">{shortcut}</kbd>
          </button>
          <SoundToggle className={`${iconButton} lg:hidden`} />
          <button
            type="button"
            onClick={toggleTheme}
            className={iconButton}
            aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
          >
            {theme === "dark" ? (
              <Sun aria-hidden className="size-5" />
            ) : (
              <Moon aria-hidden className="size-5" />
            )}
          </button>
          <button
            type="button"
            onClick={openPalette}
            className={`${iconButton} lg:hidden`}
            aria-label="Open menu and search"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </header>
      <SoundToggle className="glass-float fixed right-4 bottom-4 z-20 hidden size-11 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:border-copper hover:text-ink lg:grid" />
    </>
  );
}
