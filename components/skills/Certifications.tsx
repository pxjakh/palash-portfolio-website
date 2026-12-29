import { BadgeCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function Certifications() {
  return (
    <Reveal className="mt-16">
      <h3 id="certifications" className="text-2xl font-semibold tracking-tight">
        Certifications
      </h3>
      <ul className="mt-5 grid gap-4 md:grid-cols-3 md:gap-5">
        {profile.certifications.map((item) => (
          <li key={item.name} className="glass p-6">
            <BadgeCheck aria-hidden className="size-7 text-teal" strokeWidth={1.75} />
            <p className="mt-4 text-lg leading-snug font-semibold">{item.name}</p>
            <p className="mt-1 text-muted">{item.detail}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
