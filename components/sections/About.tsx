import { Counter } from "@/components/ui/Counter";
import { MarginNote } from "@/components/ui/MarginNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { InterestWall } from "./InterestWall";

const card = "glass flex flex-col p-6 md:p-8";
const figure = "display text-6xl md:text-7xl";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell overflow-x-clip py-24 md:py-32">
      <SectionHeading id="about-title" title="About me" />
      <div className="grid gap-4 md:grid-cols-6 md:gap-5">
        <Reveal
          spotlight
          className={`${card} gap-x-14 gap-y-6 md:col-span-6 md:p-12 lg:flex-row lg:items-end`}
        >
          <p className="max-w-[27ch] text-2xl leading-[1.18] font-semibold tracking-tight text-pretty md:text-[2.75rem]">
            {profile.bio}
          </p>
          <p className="max-w-prose text-lg text-pretty text-muted lg:max-w-sm">{profile.story}</p>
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
          <p className={figure}>
            <span className="text-[0.55em]">Top </span>
            <Counter from={200} to={10} />
          </p>
          <p className="mt-auto pt-8">
            <span className="font-semibold">Of 200 teams in Take AIM</span>
            <span className="mt-1 block text-muted">Georgia Tech and INFORMS</span>
          </p>
        </Reveal>
      </div>
      <div id="interests" className="pt-16 md:pt-20">
        <Reveal>
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">Off the clock</h3>
          <MarginNote arrow="down" className="mt-2 mb-7 ml-4">
            pick one up and throw it
          </MarginNote>
        </Reveal>
        <InterestWall />
      </div>
    </section>
  );
}
