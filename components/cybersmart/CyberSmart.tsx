import { ArrowUpRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/button";
import { MarginNote } from "@/components/ui/MarginNote";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Reveal } from "@/components/ui/Reveal";
import { cybersmart } from "@/data/cybersmart";
import { ScamGame } from "./ScamGame";

export function CyberSmart() {
  return (
    <section
      id="cybersmart"
      aria-labelledby="cybersmart-title"
      className="border-y border-line bg-raised"
    >
      <div className="shell grid grid-cols-1 gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        <Reveal>
          <p className="text-lg text-copper-ink">
            {cybersmart.role}, {cybersmart.name}
          </p>
          <h3 id="cybersmart-title" className="display mt-3 text-4xl md:text-6xl">
            {cybersmart.headline}
          </h3>
          <p className="mt-5 max-w-xl text-lg text-muted">{cybersmart.summary}</p>
          <dl className="mt-7 grid max-w-xl gap-x-8 gap-y-4 sm:grid-cols-2">
            {cybersmart.courses.map((course) => (
              <div key={course.title} className="border-t border-line pt-3">
                <dt className="text-sm text-muted">{course.grades}</dt>
                <dd className="mt-1 text-lg leading-snug font-semibold">{course.title}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 max-w-xl text-muted">{cybersmart.format}</p>
          <a
            href={cybersmart.siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimary} mt-8`}
          >
            Visit CyberSmart Youth
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <MarginNote arrow="down" className="mb-3 ml-6">
            can you spot the trick?
          </MarginNote>
          <ScamGame />
        </Reveal>
        <Reveal className="lg:col-span-2">
          <ProductFrame
            name={cybersmart.name}
            url={cybersmart.siteUrl}
            preview={cybersmart.preview}
            sizes="(min-width: 1200px) 1136px, 100vw"
          />
        </Reveal>
      </div>
    </section>
  );
}
