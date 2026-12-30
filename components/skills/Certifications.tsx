import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Certifications() {
  return (
    <Reveal className="mt-16">
      <h3 id="certifications" className="scroll-mt-28 text-2xl font-semibold tracking-tight">
        Certifications
      </h3>
      <ul className="focus-list mt-5 grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
        {profile.certifications.map((item) => (
          <li key={item.name} className="focus-item glass flex gap-4 p-5 lg:flex-col lg:p-6">
            <BadgeCheck aria-hidden className="size-7 shrink-0 text-teal" strokeWidth={1.75} />
            <div>
              <p className="text-lg text-balance leading-snug font-semibold">{item.name}</p>
              <p className="mt-1 text-muted">
                {item.issuer}, {item.issued}
              </p>
              {item.expires && <p className="text-sm text-muted">Valid through {item.expires}</p>}
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View credential: ${item.name}`}
                  className="mt-3 inline-flex min-h-8 items-center gap-1 font-medium text-copper-ink underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  View credential
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
