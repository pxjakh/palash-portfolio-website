import { BadgeCheck } from "lucide-react";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { MarketYears } from "./MarketYears";

const card = "glass flex flex-col p-6 md:p-8";
const figure = "display text-6xl md:text-7xl";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-24 md:py-32">
      <SectionHeading id="about-title" title="Markets first, then the code to study them" />
      <div className="grid gap-4 md:grid-cols-6 md:gap-5">
        <Reveal spotlight className={`${card} md:col-span-4`}>
          <p className="max-w-[38ch] text-xl leading-snug font-medium text-pretty md:text-[1.75rem]">
            {profile.bio}
          </p>
          <div className="mt-auto pt-10">
            <MarketYears />
          </div>
        </Reveal>
        <Reveal spotlight delay={0.06} className={`${card} md:col-span-2`}>
          <p className={figure}>
            <Counter from={0} to={20} suffix="+" />
          </p>
          <p className="mt-auto pt-8">
            <span className="font-semibold">Companies independently analyzed</span>
            <span className="mt-1 block text-muted">ROIC–WACC spreads and CROCI</span>
          </p>
        </Reveal>
        <Reveal
          spotlight
          className={`${card} border-copper bg-copper text-on-copper md:col-span-2`}
        >
          <p className={figure}>
            <Counter from={12} to={1} />
            <span className="text-[0.55em]">st place</span>
          </p>
          <p className="mt-auto pt-8">
            <span className="font-semibold">Economics Division</span>
            <span className="mt-1 block">Georgia Social Studies Fair</span>
          </p>
        </Reveal>
        <Reveal spotlight delay={0.06} className={`${card} md:col-span-2`}>
          <p className={figure}>
            <Counter from={0} to={150} suffix="+" />
          </p>
          <p className="mt-auto pt-8">
            <span className="font-semibold">Scouts led</span>
            <span className="mt-1 block text-muted">As ASPL of Programs, Troop 415</span>
          </p>
        </Reveal>
        <Reveal spotlight delay={0.12} className={`${card} md:col-span-2`}>
          <p className="display flex items-center gap-3 text-4xl md:text-5xl">
            <BadgeCheck aria-hidden className="size-11 text-teal" strokeWidth={1.75} />
            MOS
          </p>
          <p className="mt-auto pt-8">
            <span className="font-semibold">Microsoft Office Specialist certified</span>
            <span className="mt-1 block text-muted">
              PowerPoint Associate, Microsoft 365 Apps
            </span>
          </p>
        </Reveal>
        <Reveal
          spotlight
          className={`${card} gap-x-10 gap-y-4 md:col-span-6 md:flex-row md:items-center`}
        >
          <h3 className="shrink-0 font-semibold">Pathways at South Forsyth</h3>
          <ul className="flex flex-wrap gap-x-10 gap-y-2 text-xl md:ml-auto md:text-2xl">
            {profile.pathways.map((pathway) => (
              <li key={pathway}>{pathway}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
