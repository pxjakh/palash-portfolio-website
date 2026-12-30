import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { awards } from "@/data/awards";

export function Awards() {
  return (
    <ol className="focus-list border-t border-line">
      {awards.map((award) => (
        <li key={award.title} className="focus-item border-b border-line">
          <Reveal className="grid gap-x-10 gap-y-2 py-7 md:grid-cols-[13rem_minmax(0,1fr)_auto] md:items-baseline md:py-9">
            <p className="display text-4xl text-copper-ink md:text-5xl">{award.place}</p>
            <div>
              <h4 className="text-xl leading-snug font-semibold tracking-tight md:text-2xl">
                {award.title}
              </h4>
              <p className="mt-1 max-w-prose text-muted">{award.detail}</p>
              {award.link && (
                <a
                  href={award.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex min-h-8 items-center gap-1 font-medium text-copper-ink underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  {award.link.label}
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
            {award.date && <p className="text-muted">{award.date}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
