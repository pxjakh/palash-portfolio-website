import { ArrowUpRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredArticle } from "@/data/writing";
import { GhostComputeWidget } from "./GhostComputeWidget";

export function Writing() {
  return (
    <section id="research" aria-labelledby="research-title" className="shell py-24 md:py-32">
      <SectionHeading id="research-title" title="Research" />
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
            <a
              href={featuredArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonPrimary} mt-7`}
            >
              Read the article
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
        </Reveal>
        <Reveal spotlight className="glass p-5 md:p-8">
          <GhostComputeWidget />
        </Reveal>
      </article>
    </section>
  );
}
