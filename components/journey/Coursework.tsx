"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { buttonGhost } from "@/components/ui/button";
import { school } from "@/data/school";

export function Coursework() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="coursework-panel"
        onClick={() => setOpen(!open)}
        className={buttonGhost}
      >
        Relevant Coursework
        <Plus
          aria-hidden
          className={`size-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        />
      </button>
      <div id="coursework-panel" className="collapse-panel" data-open={open}>
        <div>
          <div className="grid gap-8 pt-7 md:grid-cols-2 md:gap-14">
            {school.coursework.map((group) => (
              <div key={group.title}>
                <h5 className="font-semibold">{group.title}</h5>
                <ul className="mt-2">
                  {group.courses.map((course) => (
                    <li key={course.name} className="border-b border-line py-2.5">
                      {course.name}
                      {course.note && (
                        <span className="block text-sm text-muted">{course.note}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
