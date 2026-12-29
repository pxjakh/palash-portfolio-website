import { ArrowUpRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { equityResearch, featuredArticle } from "@/data/writing";
import { GhostComputeWidget } from "./GhostComputeWidget";
import { SpreadExplorer } from "./SpreadExplorer";

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-title" className="shell py-24 md:py-32">
      <SectionHeading id="writing-title" title="Writing & research" />
      <article className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-muted">
            {featuredArticle.publication}, {featuredArticle.date}
          </p>
          <h3 className="display mt-3 text-3xl md:text-[2.75rem]">{featuredArticle.title}</h3>
          <p className="mt-5 text-lg text-muted">{featuredArticle.summary}</p>
          <p className="mt-4 text-muted">
            Move the sliders to see what happens to price when idle GPUs reach the
            market, and what a futures contract does for a buyer.
          </p>
          {featuredArticle.url && (
            <a
              href={featuredArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonPrimary} mt-7`}
            >
              Read the article
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          )}
        </Reveal>
        <Reveal spotlight className="glass p-5 md:p-8">
          <GhostComputeWidget />
        </Reveal>
      </article>
      <article className="mt-16 grid gap-8 border-t border-line pt-14 md:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <Reveal>
          <h3 className="display text-3xl">{equityResearch.title}</h3>
          <p className="mt-4 text-lg text-muted">{equityResearch.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {equityResearch.methods.map((method) => (
              <li key={method} className="tag text-ink">
                {method}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal spotlight className="glass p-5 md:p-8">
          <SpreadExplorer />
        </Reveal>
      </article>
    </section>
  );
}
