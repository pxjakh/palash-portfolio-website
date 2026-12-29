"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { useSite } from "@/components/layout/Providers";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { buttonGhost, buttonPrimary } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { useModifierKey } from "@/lib/hooks";
import { HeroBackdrop } from "./HeroBackdrop";
import { KineticName } from "./KineticName";
import { RoleCycler } from "./RoleCycler";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { openPalette } = useSite();
  const shortcut = useModifierKey();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  // Computed in JS: the browser-native version would track this block, not the section.
  const opacity = useTransform(() => Math.max(0, 1 - scrollYProgress.get() / 0.75));

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col justify-end overflow-clip pt-28 pb-12 md:pb-16"
    >
      <HeroBackdrop progress={scrollYProgress} />
      <motion.div className="shell relative" style={{ y, opacity }}>
        <KineticName />
        <RoleCycler />
        <p className="mt-6 max-w-xl text-lg text-pretty md:text-xl">{profile.intro}</p>
        <p className="mt-2 max-w-xl text-muted">
          {profile.classOf}, {profile.school}, {profile.location}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Magnetic>
            <a href="#projects" className={buttonPrimary}>
              Explore Projects
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#research" className={buttonGhost}>
              Read Research
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonGhost}
            >
              <GitHubIcon className="size-4" />
              GitHub
            </a>
          </Magnetic>
          <button
            type="button"
            onClick={openPalette}
            className="hidden min-h-12 cursor-pointer items-center gap-2 px-3 text-muted transition-colors hover:text-ink md:inline-flex"
          >
            <kbd className="rounded-md border border-line bg-glass px-2 py-0.5 font-sans text-sm">
              {shortcut}
            </kbd>
            to jump anywhere
          </button>
        </div>
      </motion.div>
    </section>
  );
}
