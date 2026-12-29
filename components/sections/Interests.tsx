import { SectionHeading } from "@/components/ui/SectionHeading";
import { InterestWall } from "./InterestWall";

export function Interests() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-title"
      className="overflow-clip py-24 md:py-32"
    >
      <div className="shell">
        <SectionHeading id="interests-title" title="Off the clock">
          Pick one up and throw it.
        </SectionHeading>
        <InterestWall />
      </div>
    </section>
  );
}
