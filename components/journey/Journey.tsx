import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Awards } from "./Awards";
import { Extracurriculars } from "./Extracurriculars";
import { School } from "./School";

const parts = [
  { id: "school", label: "School" },
  { id: "extracurriculars", label: "Extracurriculars" },
  { id: "awards", label: "Awards" },
];

function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="pt-16 md:pt-24">
      <Reveal className="mb-8 md:mb-10">
        <h3 id={`${id}-title`} className="display text-3xl md:text-[2.75rem]">
          {title}
        </h3>
      </Reveal>
      {children}
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="shell py-24 md:py-32">
      <SectionHeading id="journey-title" title="Journey">
        School, what I do outside it, and what came of it.
      </SectionHeading>
      <nav aria-label="Journey" className="-mt-4 flex flex-wrap gap-2 md:-mt-8">
        {parts.map((part) => (
          <a
            key={part.id}
            href={`#${part.id}`}
            className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-[0.9375rem] font-medium text-muted transition-colors hover:border-copper hover:text-ink"
          >
            {part.label}
          </a>
        ))}
      </nav>
      <Part id="school" title="School">
        <School />
      </Part>
      <Part id="extracurriculars" title="Extracurriculars">
        <Extracurriculars />
      </Part>
      <Part id="awards" title="Awards">
        <Awards />
      </Part>
    </section>
  );
}
