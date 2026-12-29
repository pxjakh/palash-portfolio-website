import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function SectionHeading({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="display text-4xl md:text-6xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg text-muted">{children}</p>}
    </Reveal>
  );
}
