import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";
import { school } from "@/data/school";
import { Coursework } from "./Coursework";

export function School() {
  return (
    <Reveal
      spotlight
      className="glass grid gap-x-14 gap-y-8 p-6 md:p-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]"
    >
      <div>
        <h4 className="text-2xl font-semibold tracking-tight md:text-3xl">{school.name}</h4>
        <p className="mt-1 text-copper-ink">{profile.classOf}</p>
        <p className="mt-5 max-w-prose text-lg text-pretty text-muted">
          {school.description}
        </p>
      </div>
      <div>
        <h4 className="text-sm text-muted">Pathways</h4>
        <ul>
          {school.pathways.map((pathway) => (
            <li
              key={pathway}
              className="border-b border-line py-3 text-xl font-medium last:border-0"
            >
              {pathway}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg:col-span-2">
        <Coursework />
      </div>
    </Reveal>
  );
}
