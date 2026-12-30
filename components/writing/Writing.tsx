import { ArrowUpRight } from "lucide-react";
import { buttonPrimary } from "@/components/ui/button";
import { ProductFrame } from "@/components/ui/ProductFrame";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredArticle } from "@/data/writing";

export function Writing() {
  return (
    <section id="research" aria-labelledby="research-title" className="shell py-24 md:py-32">
      <SectionHeading id="research-title" title="Research" />
      <article className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-muted">
            {featuredArticle.publication}, {featuredArticle.date}
          </p>
          <h3 className="display mt-3 text-3xl md:text-[2.75rem]">{featuredArticle.title}</h3>
          <p className="mt-5 text-lg text-muted">{featuredArticle.summary}</p>
          <a
            href={featuredArticle.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimary} mt-7`}
          >
            Open in the journal
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </Reveal>
        <Reveal>
          <ProductFrame
            name="Ghost Compute"
            url={featuredArticle.url}
            preview={featuredArticle.preview}
            sizes="(min-width: 1024px) 640px, 100vw"
          />
        </Reveal>
      </article>
    </section>
  );
}
